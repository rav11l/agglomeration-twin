
"""Compile fixed-time bus and rail GTFS for one date in Tatarstan."""
import argparse
import csv
from datetime import date
from io import TextIOWrapper
import json
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile

DAY_NAMES = ("monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday")


def rows(feed, name, required=True):
    try:
        member = feed.open(name + ".txt")
    except KeyError:
        if required:
            raise ValueError(f"Missing {name}.txt") from None
        return
    with TextIOWrapper(member, encoding="utf-8-sig", newline="") as stream:
        yield from csv.DictReader(stream)


def active_services(feed, day):
    key = day.strftime("%Y%m%d")
    services = {row["service_id"] for row in rows(feed, "calendar", False)
                if row["start_date"] <= key <= row["end_date"] and row[DAY_NAMES[day.weekday()]] == "1"}
    for row in rows(feed, "calendar_dates", False):
        if row["date"] != key:
            continue
        if row["exception_type"] == "1":
            services.add(row["service_id"])
        elif row["exception_type"] == "2":
            services.discard(row["service_id"])
        else:
            raise ValueError("Unknown calendar exception type")
    return services


def minute(value, round_up=False):
    hours, minutes, seconds = map(int, value.split(":"))
    if not 0 <= hours < 48 or not 0 <= minutes < 60 or not 0 <= seconds < 60:
        raise ValueError(f"Invalid stop time {value}")
    return hours * 60 + minutes + int(round_up and seconds != 0)


def clock(value):
    hours, minutes = divmod(value, 60)
    return f"{hours:02d}:{minutes:02d}"


def compile_feed(feed, day, source, walkway):
    if not list(urlsplit(source).netloc) or urlsplit(source).scheme not in ("https", "http"):
        raise ValueError("Use a public HTTP(S) source URL")
    agencies = list(rows(feed, "agency"))
    if any(row["agency_timezone"] != "Europe/Moscow" for row in agencies):
        raise ValueError("Expected Europe/Moscow in agency.txt")
    services = active_services(feed, day)
    routes = {row["route_id"]: row for row in rows(feed, "routes") if row["route_type"] in ("2", "3")}
    meta = {row["trip_id"]: row["route_id"] for row in rows(feed, "trips")
            if row["service_id"] in services and row["route_id"] in routes}
    if not meta:
        raise ValueError("No active bus or rail trips on the selected date")
    if any(row["trip_id"] in meta for row in rows(feed, "frequencies", False)):
        raise ValueError("Expand frequency templates into dated trips before import")
    if list(rows(feed, "transfers", False)):
        raise ValueError("Supply explicit directed pedestrian links after resolving GTFS transfer rules")
    names = {row["stop_id"]: row for row in rows(feed, "stops")}
    calls = {trip_id: [] for trip_id in meta}
    for row in rows(feed, "stop_times"):
        if row["trip_id"] in calls:
            calls[row["trip_id"]].append(row)
    trips, used = [], set()
    for trip_id, stops in calls.items():
        route = routes[meta[trip_id]]
        name = route.get("route_short_name") or route.get("route_long_name") or route["route_id"]
        mode = "rail" if route["route_type"] == "2" else "bus"
        stops.sort(key=lambda row: int(row["stop_sequence"]))
        if len(stops) < 2 or any(not (row["departure_time"] and row["arrival_time"]) for row in stops):
            raise ValueError(f"Missing fixed stop times in {trip_id}")
        if any(row.get("pickup_type") in ("2", "3") or row.get("drop_off_type") in ("2", "3") for row in stops):
            raise ValueError(f"On-demand stop calls in {trip_id} need an explicit conversion")
        for index, first in enumerate(stops[:-1]):
            if first.get("pickup_type") == "1":
                continue
            dep = minute(first["departure_time"])
            for last in stops[index + 1:]:
                arr = minute(last["arrival_time"], round_up=True)
                if last.get("drop_off_type") == "1" or first["stop_id"] == last["stop_id"]:
                    continue
                if not dep < arr < 2880:
                    raise ValueError(f"Non-increasing or out-of-range time in {trip_id}")
                used.update((first["stop_id"], last["stop_id"]))
                trips.append({"from": first["stop_id"], "to": last["stop_id"], "dep": clock(dep),
                              "arr": clock(arr), "route": name, "mode": mode, "source": source,
                              "estimated": False})
    stops = {key: {"id": key, "ru": names[key]["stop_name"], "en": names[key]["stop_name"]} for key in sorted(used)}
    for node in walkway["stops"]:
        if node["id"] in stops:
            raise ValueError(f"Duplicate node ID {node['id']}")
        stops[node["id"]] = node
    for edge in walkway["walks"]:
        if edge["from"] not in stops or edge["to"] not in stops:
            raise ValueError("A walking link refers to an unknown stop or settlement")
    return {"service_date": day.isoformat(), "timezone": "Europe/Moscow", "stops": list(stops.values()),
            "walks": walkway["walks"], "trips": trips, "boards": [], "sources": [source]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("gtfs", type=Path)
    parser.add_argument("date", type=date.fromisoformat)
    parser.add_argument("output", type=Path)
    parser.add_argument("--source", required=True)
    parser.add_argument("--walks", type=Path, help="JSON containing settlement nodes and directed walking links")
    args = parser.parse_args()
    walks = json.loads(args.walks.read_text(encoding="utf-8-sig")) if args.walks else {"stops": [], "walks": []}
    with ZipFile(args.gtfs) as feed:
        result = compile_feed(feed, args.date, args.source, walks)
    args.output.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
