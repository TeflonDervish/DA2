// Выполнять в mongosh после выбора базы phoneDB.

// Индексы из отчёта.
db.smartphones.createIndex({ model: 1, "brand.name": 1 });
db.smartphones.createIndex({ features: "text" });

// Замена найденного документа.
db.smartphones.replaceOne(
  { model: "iPhone 15" },
  {
    model: "iPhone 15 Pro",
    brand: { name: "Apple", country: "USA" },
    specs: { ram: "8GB", storage: "1TB" },
    features: ["Dynamic Island", "5G"],
    price: 1299,
    year: 2023
  }
);

// Обновление цены одного документа.
db.smartphones.updateOne(
  { model: "Galaxy S23" },
  { $set: { price: 1099 } }
);

// Добавление поля discount всем документам.
db.smartphones.updateMany(
  {},
  { $set: { discount: "10%" } }
);

// Проверка плана для запроса без подходящего индекса.
const explainResult = db.smartphones.find({ year: 2023 }).explain("executionStats");
if (explainResult.queryPlanner.winningPlan.stage === "COLLSCAN") {
  print("Индекс не используется: выполняется полное сканирование коллекции (COLLSCAN)");
} else {
  const indexName = explainResult.queryPlanner.winningPlan.inputStage?.indexName || "не определён";
  print("Используется индекс: " + indexName);
}
