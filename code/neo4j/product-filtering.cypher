// Индексы для характеристик и категории товара.
CREATE INDEX attribute_key_value IF NOT EXISTS
FOR (a:Attribute) ON (a.key, a.value);

CREATE INDEX product_category IF NOT EXISTS
FOR (p:Product) ON (p.category);

// Пример графа.
CREATE (p1:Product {id: 1, name: "Ноутбук X", category: "Электроника"});
CREATE (p2:Product {id: 2, name: "Кроссовки Y", category: "Обувь"});

CREATE (a1:Attribute {key: "цвет", value: "черный"});
CREATE (a2:Attribute {key: "диагональ экрана", value: "15.6''"});
CREATE (a3:Attribute {key: "размер", value: "42"});

MATCH (p:Product {id: 1}), (a:Attribute {key: "цвет", value: "черный"})
CREATE (p)-[:HAS_ATTRIBUTE]->(a);

MATCH (p:Product {id: 1}), (a:Attribute {key: "диагональ экрана", value: "15.6''"})
CREATE (p)-[:HAS_ATTRIBUTE]->(a);

MATCH (p:Product {id: 2}), (a:Attribute {key: "размер", value: "42"})
CREATE (p)-[:HAS_ATTRIBUTE]->(a);

// Поиск по одной характеристике.
MATCH (p:Product)-[:HAS_ATTRIBUTE]->(a:Attribute {key: "цвет", value: "черный"})
RETURN p;

// Поиск по двум характеристикам одновременно.
MATCH (p:Product)
WHERE EXISTS {
  MATCH (p)-[:HAS_ATTRIBUTE]->(:Attribute {key: "цвет", value: "черный"})
}
AND EXISTS {
  MATCH (p)-[:HAS_ATTRIBUTE]->(:Attribute {key: "диагональ экрана", value: "15.6''"})
}
RETURN p;

// Комбинация OR и условия по категории/цене.
MATCH (p:Product)
WHERE (
  EXISTS { MATCH (p)-[:HAS_ATTRIBUTE]->(:Attribute {key: "цена", value: "1000"}) }
  OR (p.category = "Электроника" AND p.price > 500)
)
RETURN p;

// Параметризованный поиск по нескольким характеристикам.
:param attributes => [
  {key: "цвет", value: "черный"},
  {key: "диагональ экрана", value: "15.6''"}
];

MATCH (p:Product)
WHERE ALL(attr IN $attributes WHERE EXISTS {
  MATCH (p)-[:HAS_ATTRIBUTE]->(a:Attribute {key: attr.key, value: attr.value})
})
RETURN p;

// Денормализация часто используемого числового атрибута.
MATCH (p:Product)-[:HAS_ATTRIBUTE]->(a:Attribute {key: "цена"})
SET p.price = toInteger(a.value);

// Вызов APOC из примера отчёта.
CALL apoc.cypher.run(
  "MATCH (p:Product)-[:HAS_ATTRIBUTE]->(a:Attribute)\n" +
  "WHERE a.key = $key AND a.value = $value\n" +
  "RETURN p",
  {key: "цвет", value: "черный"}
) YIELD value;

// Проверка плана выполнения.
PROFILE
MATCH (p:Product)-[:HAS_ATTRIBUTE]->(a:Attribute {key: "цвет", value: "черный"})
RETURN p;
