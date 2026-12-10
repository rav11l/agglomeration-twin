
"""Build directed OSM walking links between selected settlement points and stops."""
import argparse
import json
from math import ceil, isfinite
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

DEFAULT_SERVER = "https://routing.openstreetmap.de/routed-foot"


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def point(node):
    lon, lat = node["lon"], node["lat"]
    if not -180 <= lon <= 180 or not -90 <= lat <= 90:
        raise ValueError(f"Invalid coordinate for {node['id']}")
    return f"{lon:.7f},{lat:.7f}"


def route(from_node, to_node, serve, max_snap):
    coordinates = point(from_node) + ";" + point(to_node)
    query = urlencode({"overview": "false", "alternatives": "false",
                       "radiuses": f"{max_snap};{max_snap}"}, safe=";")
    url = serve.rstrip("/") + "/route/v1/driving/" + coordinates + "?" + query
    request = Request(url, headers={"User-Agent": "DigitalEconomyLab-agglomeration-twin/1.0"})
    try:
        with urlopen(request, timeout=20) as response:
            data = json.load(response)
    except HTTPError as exc:
        if exc.code != 400:
            raise
        data = json.load(exc)
    if data.get("code") in ("NoRoute", "NoSegment"):
        return None
    if data.get("code") != "Ok" or len(data.get("waypoints", [])) != 2:
        raise ValueError(f"Unexpected walking service response: {data.get('code')}")
    snaps = [waypoint["distance"] for waypoint in data["waypoints"]]
    duration = data["routes"][0]["duration"]
    if any(not isfinite(distance) or distance < 0 for distance in snaps) or not isfinite(duration) or duration < 0:
        raise ValueError("Invalid walking route measurements")
    if max(snaps) > max_snap:
        return None
    return dict(from_=from_node["id"], to=to_node["id"], minutes=max(1, ceil(duration / 60)),
                estimated=True, source=url, attribution="© OpenStreetMap contributors (ODbL)")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("points", type=Path, help="JSON with stops, settlements, and explicit directed pairs")
    parser.add_argument("output", type=Path)
    parser.add_argument("--server", default=DEFAULT_SERVER, help="OSRM server with a pedestrian profile")
    parser.add_argument("--max-snap", type=int, default=25, help="Maximum snap distance, metres")
    args = parser.parse_args()
    if args.max_snap < 1:
        parser.error("--max-snap must be positive")
    data = read(args.points)
    nodes = {}
    for node in data["stops"] + data["settlements"]:
        if node["id"] in nodes:
            raise ValueError(f"Duplicate point {node['id']}")
        point(node)
        nodes[node["id"]] = node
    reached, gaps, seen = [], [], set()
    for origin, destination in data["pairs"]:
        if (origin, destination) in seen or origin == destination:
            raise ValueError("Expected unique, directed pairs of distinct points")
        seen.add((origin, destination))
        try:
            edge = route(nodes[origin], nodes[destination], args.server, args.max_snap)
        except (URLError, TimeoutError) as exc:
            raise SystemExit(f"Walking service unavailable for {origin} → {destination}: {exc}") from exc
        if edge is None:
            gaps.append([origin, destination])
        else:
            edge["from"] = edge.pop("from_")
            reached.append(edge)
    args.output.write_text(json.dumps({"stops": data["settlements"], "walks": reached, "gaps": gaps},
                                      ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
