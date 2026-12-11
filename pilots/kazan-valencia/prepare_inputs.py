from pathlib import Path
from zipfile import ZipFile
import argparse

import pandas as pd


PLACES = {
    "городской округ город Казань": "Казань",
    "Высокогорский муниципальный район": "Высокогорский",
    "Пестречинский муниципальный район": "Пестречинский",
    "Зеленодольский муниципальный район": "Зеленодольский",
    "Лаишевский муниципальный район": "Лаишевский",
    "Верхнеуслонский муниципальный район": "Верхнеуслонский",
}


def main():
    parser = argparse.ArgumentParser()
    for arg in ("bank", "sber", "twin", "dana", "out"):
        parser.add_argument(f"--{arg}", required=True, type=Path)
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)

    bank = pd.read_csv(args.bank)
    assert bank["DES_VALUE"].eq("Variación interanual").all()
    assert bank["GEO_LEVEL"].isin(["MUN", "TOTAL"]).all()
    bank["period"] = pd.to_datetime(bank["DATE"], format="%m/%Y").dt.strftime("%Y-%m")
    bank["place"] = bank["DES_MUNI"].where(bank["GEO_LEVEL"].eq("MUN"), "España")
    bank = bank.rename(columns={"VALUE": "growth_pct"})
    bank = bank.loc[bank["period"].between("2023-01", "2024-12"),
                    ["period", "place", "growth_pct"]]
    assert len(bank) == 240 and bank["growth_pct"].notna().all()
    assert not bank.duplicated(["period", "place"]).any()
    bank.sort_values(["period", "place"]).to_csv(args.out / "valencia_monthly_yoy.csv", index=False)

    sber_columns = ["period", "mo", "value", "category_15", "obs_status",
                    "unit_measure", "unit_mult"]
    if args.sber.suffix.lower() == ".parquet":
        sber = pd.read_parquet(args.sber, columns=sber_columns)
    else:
        sber = pd.read_csv(args.sber, sep=None, engine="python", encoding="utf-8-sig",
                           usecols=sber_columns, dtype={"unit_mult": str})
    sber = sber[sber["category_15"].eq("Все категории") & sber["mo"].isin(PLACES)].copy()
    assert sber["obs_status"].eq("A").all()
    assert sber["unit_measure"].eq("руб.").all() and sber["unit_mult"].eq("0").all()
    sber["place"] = sber["mo"].map(PLACES)
    sber["period"] = sber["period"].str[:7]
    assert len(sber) == 144 and (sber["value"] > 0).all()
    assert not sber.duplicated(["period", "place"]).any()
    sber[["period", "place", "value"]].sort_values(["period", "place"]).to_csv(
        args.out / "kazan_monthly_card_rub.csv", index=False)

    with ZipFile(args.twin) as archive:
        entries = [name for name in archive.namelist() if name.endswith("/data/od_ipp_2022.csv")]
        assert len(entries) == 1
        (args.out / "kazan_od_ipp_2022.csv").write_bytes(archive.read(entries[0]))

    dana = pd.read_csv(args.dana)
    columns = ["date", "trips_to_valencia", "trips_from_valencia"]
    dana.loc[dana["date"].between("2024-10-01", "2024-11-05"), columns].to_csv(
        args.out / "valencia_dana_daily.csv", index=False)


if __name__ == "__main__":
    main()
