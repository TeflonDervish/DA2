# Лабораторная работа № 2 — Redis и MongoDB

## Запуск баз данных

Запустить Redis и MongoDB из корня репозитория:

```bash
docker compose up -d
```

Redis доступен на `localhost:6379`, MongoDB — на `localhost:27017`. Данные сохраняются в именованных Docker volumes. Остановить контейнеры можно командой `docker compose down`; для удаления данных потребуется `docker compose down -v`.

В репозитории собраны изображения, извлечённые из отчёта `Laboratornaya_rabota_2.docx`. Они сгруппированы по базе данных, к которой относятся.

## Структура

```text
assets/
├── mongodb/
│   ├── collections.png
│   ├── collections-setup.png
│   ├── document-model.png
│   ├── document-example.png
│   ├── document-view.png
│   ├── file-task-collection.png
│   ├── document-count.png
│   ├── indexes.png
│   ├── document-replacement.png
│   ├── field-update.png
│   └── query-plan.png
└── redis/
    └── cities-score.png
```

## Redis

`assets/redis/cities-score.png` — иллюстрация к заданию со списком городов, стоимостью и временем перелёта, а также расчётом приоритетного score.

## MongoDB

Изображения в `assets/mongodb/` показывают создание коллекций и документов, работу с заданием на обработку строк, подсчёт документов, индексы, замену и обновление документа, а также план запроса.

Исходный отчёт содержит также текстовый раздел о Neo4j, но встроенных изображений для него нет.

## Код

Фрагменты команд и запросов из текста отчёта и скриншотов вынесены в `code/`:

- `code/redis/cities.redis` — добавление городов в sorted set и вывод направлений по score.
- `code/mongodb/setup.js` — создание исходных коллекций и примеры телефонов.
- `code/mongodb/aggregate-phones.js` — `$lookup`, `$project`, `$merge` и команды экспорта.
- `code/mongodb/smartphones.js` — документы смартфонов, видимые на скриншоте, и подсчёт записей.
- `code/mongodb/updates-and-indexes.js` — индексы, замена и обновление документов, проверка плана запроса.
- `code/neo4j/product-filtering.cypher` — модель графа, индексы и запросы фильтрации из текстового раздела.

В исходниках отчёта есть фрагменты с несовпадающими схемами (например, `brand_id` в агрегации и вложенное поле `brand` в другом примере); они оставлены отдельными примерами. Скриншот массива смартфонов обрезан, поэтому файл содержит только видимые записи, хотя в отчёте указано 11 документов. Для задания Redis о топ-3 добавлены команды сортировки, соответствующие условию. Код для обработки файла `f` в `g` в документе не приведён.

## Google Colab

Исходный notebook сохранён в [`notebooks/laboratornaya_rabota_2_colab.ipynb`](notebooks/laboratornaya_rabota_2_colab.ipynb). Его кодовые ячейки также вынесены по отдельным файлам в `code/colab/`:

- `redis_setup.sh` — установка и запуск Redis из ячеек Colab.
- `redis_cities.py` — загрузка городов в Redis и вывод трёх дешёвых/дорогих направлений.
- `upload_file.py` и `inspect_input.py` — загрузка `f.txt` в Colab и просмотр содержимого.
- `transform_file.py` — перенос цифр в конец каждой строки и запись результата в `g.txt`.

`upload_file.py` использует API Google Colab; остальные Python-файлы рассчитаны на запуск в среде с установленными зависимостями и доступным Redis-сервером.
