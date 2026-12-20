// Выполнять в mongosh.
use phoneDB

db.brands.insertMany([
  { _id: 1, name: "Nokia", country: "Finland" },
  { _id: 2, name: "Samsung", country: "South Korea" }
]);

db.phone_features.insertMany([
  { phone_id: 1, feature: "Wireless charging" },
  { phone_id: 1, feature: "PureView camera" },
  { phone_id: 2, feature: "5G support" },
  { phone_id: 2, feature: "120Hz display" }
]);

db.phones.insertMany([
  {
    name: "Nokia Lumia 920",
    brand: { name: "Nokia", country: "Finland" },
    features: ["Wireless charging", "PureView camera"],
    release_year: 2012
  },
  {
    name: "Galaxy S20",
    brand: { name: "Samsung", country: "South Korea" },
    features: ["5G support", "120Hz display"],
    release_year: 2020
  }
]);
