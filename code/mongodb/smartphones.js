// Демонстрационные документы из скриншота отчёта (в нём показаны 11 документов).
// Скриншот содержит начало списка; здесь сохранены видимые записи.
use phoneDB

db.smartphones.insertMany([
  {
    model: "iPhone 15",
    brand: { name: "Apple", country: "USA" },
    specs: { ram: "8GB", storage: "256GB" },
    features: ["Face ID", "5G"],
    price: 999,
    year: 2023
  },
  {
    model: "Pixel 7 Pro",
    brand: { name: "Google", country: "USA" },
    specs: { ram: "12GB", storage: "256GB", display: "6.7\" LTPO AMOLED" },
    features: ["Tensor G2", "5G", "120Hz"],
    price: 899,
    year: 2022
  },
  {
    model: "Redmi Note 12",
    brand: { name: "Xiaomi", country: "China" },
    specs: { ram: "6GB", storage: "128GB", display: "6.67\" AMOLED" },
    features: ["120Hz", "50MP Camera", "Fast Charge"],
    price: 299,
    year: 2023
  },
  {
    model: "Xperia 1 V",
    brand: { name: "Sony", country: "Japan" },
    specs: { ram: "12GB", storage: "512GB", display: "6.5\" 4K OLED" },
    features: ["CinemaWide", "5G", "IP68"],
    price: 1399,
    year: 2023
  },
  {
    model: "OnePlus 11",
    brand: { name: "OnePlus", country: "China" },
    specs: { ram: "16GB", storage: "256GB", display: "6.7\" Fluid AMOLED" }
  }
]);

// В документе указано 11 записей, но остальные 6 не видны на скриншоте.
db.smartphones.find().count();
