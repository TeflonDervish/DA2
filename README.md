# Лабораторная работа № 2 — Redis и MongoDB

В репозитории собраны примеры кода лабораторной работы и Compose-конфигурация для локального запуска Redis и MongoDB.

## Запуск баз данных

Нужен установленный Docker Engine или Docker Desktop с Docker Compose. Из корня репозитория выполните:

```bash
docker compose up -d
```

Сервисы доступны на `localhost:6379` (Redis) и `localhost:27017` (MongoDB). Данные сохраняются в именованных Docker volumes. Остановить контейнеры:

```bash
docker compose down
```

Удалить контейнеры вместе с данными:

```bash
docker compose down -v
```

## Файлы

```text
.
├── code/
│   ├── colab/       # Кодовые ячейки из Google Colab
│   ├── mongodb/     # MongoDB: коллекции, агрегация, обновления и индексы
│   ├── neo4j/       # Cypher: модель графа и фильтрация товаров
│   └── redis/       # Redis CLI: рейтинг городов
├── docker-compose.yaml
└── README.md
```

### Redis

- `code/redis/cities.redis` — команды Redis CLI для записи городов в sorted set и получения дешёвых/дорогих направлений.
- `code/colab/redis_cities.py` — версия примера для Python-клиента Redis.
- `code/colab/redis_setup.sh` — команды установки и запуска Redis в среде Colab/Linux.

### MongoDB

- `code/mongodb/setup.js` — создание коллекций и примеры документов.
- `code/mongodb/aggregate-phones.js` — объединение данных через `$lookup`, подготовка результата и `$merge`, экспорт коллекции.
- `code/mongodb/smartphones.js` — примеры документов смартфонов и подсчёт записей.
- `code/mongodb/updates-and-indexes.js` — создание индексов, замена и обновление документов, проверка плана запроса.

MongoDB-фрагменты взяты из разных примеров отчёта и используют несовпадающие схемы. Их может потребоваться адаптировать к фактическим данным перед запуском. Список смартфонов неполный: в исходном скриншоте видны только первые записи.

### Остальные файлы Colab

- `code/colab/upload_file.py` — загрузка файла через интерфейс Google Colab.
- `code/colab/inspect_input.py` — чтение и вывод `f.txt`.
- `code/colab/transform_file.py` — перенос цифр каждой строки в её конец и запись результата в `g.txt`.

`upload_file.py` работает только в Google Colab. Остальные Python-примеры запускаются в среде с соответствующими зависимостями и доступным Redis-сервером.

### Neo4j

- `code/neo4j/product-filtering.cypher` — индексы, пример графа, запросы фильтрации и анализ плана выполнения.
