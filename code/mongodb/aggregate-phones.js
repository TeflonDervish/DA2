// Собрать денормализованные документы из phones, brands и phone_features.
// Выполнять в mongosh после выбора базы phoneDB.
db.phone.aggregate([
  {
    $lookup: {
      from: "brands",
      localField: "brand_id",
      foreignField: "_id",
      as: "brand"
    }
  },
  {
    $lookup: {
      from: "phone_features",
      localField: "_id",
      foreignField: "phone_id",
      as: "features"
    }
  },
  {
    $project: {
      _id: 1,
      name: 1,
      brand: { $arrayElemAt: ["$brand", 0] },
      features: "$features",
      release_year: 1
    }
  },
  {
    $merge: {
      into: "denormalized_phones",
      on: "_id",
      whenMatched: "replace"
    }
  }
]);

// Экспорт коллекции и копирование файла из контейнера (команды PowerShell).
// Запускать в PowerShell, заменив имя контейнера/пути при необходимости.
// docker exec mongodb mongoexport --db phoneDB --collection denormalized_phones --out /data/db/phones.json
// docker cp mongodb:/data/db/phones.json "$env:USERPROFILE\Desktop\phones.json"
