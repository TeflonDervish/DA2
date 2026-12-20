import redis

# Подключаемся к Redis
r = redis.Redis(host="localhost", port=6379, db=0)

# Данные: город → (цена, время_перелета)
cities = {
    "Париж": (15000, 180),
    "Токио": (45000, 600),
    "Нью-Йорк": (30000, 540),
    "Лондон": (12000, 160),
    "Дубай": (35000, 420),
    "Барселона": (10000, 150),
}

# Записываем данные в сортированное множество
for city, (price, time) in cities.items():
    score = price * 1000 + time  # Комбинированный score
    r.zadd("Sity_redis", {city: score})

print("Данные успешно добавлены!")

# Топ-3 самых дешёвых
cheapest = r.zrange("Sity_redis", 0, 2, withscores=True)
print("Самые дешёвые:")
for city, score in cheapest:
    price = score // 1000
    time = score % 1000
    print(f"{city.decode()}: {price} руб, {time} мин")

# Топ-3 самых дорогих
expensive = r.zrevrange("Sity_redis", 0, 2, withscores=True)
print("\nСамые дорогие:")
for city, score in expensive:
    price = score // 1000
    time = score % 1000
    print(f"{city.decode()}: {price} руб, {time} мин")
