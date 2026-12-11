# Воспроизведение расчёта

Версия 0.1.0. [Заметка и результаты](https://doi.org/10.5281/zenodo.25087312).

Таблицы `results/` содержат производные результаты. В `inputs/` записаны две транспортные группы из публичного плана EMT València, с. 123, карта 91. Для полного пересчёта нужны четыре исходных файла.

| Аргумент | Где получить файл |
|---|---|
| `--bank` | [CaixaBank Research Real-Time Economics](https://realtimeeconomics.caixabankresearch.com/#/monitor). Откройте **Consumo presencial → Municipios**. Выберите Valencia, Paterna, Mislata, Burjassot, Torrent, Sagunto/Sagunt, Gandia, Alzira и Ontinyent. Затем выберите **Datos → Vista actual → Incluir total nacional → CSV → Punto**. Выгрузка должна включать все месяцы 2023–2024 годов. |
| `--sber` | [Данные конкурса СберИндекса](https://sberindex.ru/ru/research/data-sense-opisanie-nabora-dannikh-khakatona-sberindeksa-po-munitsipalnim-dannim), ежемесячные безналичные расходы по муниципальным образованиям за 2023–2024 годы. Подходит исходная таблица CSV либо та же таблица в Parquet. |
| `--twin` | [Архив двойника v0.4.1](https://doi.org/10.5281/zenodo.25083431). Скрипт читает только `data/od_ipp_2022.csv` из ZIP. |
| `--dana` | [Fernandez Pallarés и Aragonés, v3, CC BY 4.0](https://doi.org/10.17632/hcv2jydnzy.3), файл `df1_valencia.csv`. Используются дата и два столбца с количеством поездок. |

Подготовка требует Python 3.10+, pandas и PyArrow для Parquet. Подставьте пути к скачанным файлам. Запустите команды из каталога пилота.

```shell
python prepare_inputs.py --bank caixabank.csv --sber sberindex.csv --twin agglomeration-twin-v0.4.1.zip --dana df1_valencia.csv --out inputs
python run.py --inputs inputs --out reproduced
```

В `reproduced/` появятся три таблицы и `summary.json`. Контрольные значения Спирмена для Казани составляют 0,50 по объёму и −0,10 по доле поездок. Для четырёх муниципалитетов Валенсии коэффициент на скорректированных рядах равен 0,00 в обоих окнах. Портал CaixaBank обновляется, поэтому более поздняя выгрузка может отличаться от среза, использованного 11 декабря 2026 года.
