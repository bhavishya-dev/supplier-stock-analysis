db.products.insertMany([
   {
      "_id": "P1001",
      "name": "Wireless Mouse",
      "category": "Electronics",
      "price": 799,
      "stock_quantity": 50,
      "supplier": "TechSource",
      "dimensions": { "h": 4.0, "w": 6.2, "wt": 85 }
   },
   {
      "_id": "P1002",
      "name": "Mechanical Keyboard",
      "category": "Electronics",
      "price": 2499,
      "stock_quantity": 20,
      "supplier": "TechSource",
      "dimensions": { "h": 3.8, "w": 44.0, "wt": 820 }
   },
   {
      "_id": "P1008",
      "name": "Portable SSD",
      "category": "Storage",
      "price": 5999,
      "stock_quantity": 18,
      "supplier": "NovaSupply",
      "dimensions": { "h": 1.0, "w": 7.0, "wt": 52 }
   },
   {
      "_id": "P1010",
      "name": "Smartwatch",
      "category": "Electronics",
      "price": 7999,
      "stock_quantity": 12,
      "supplier": "ByteCom",
      "dimensions": { "h": 1.2, "w": 4.0, "wt": 38 }
   },
   {
      "_id": "P1018",
      "name": "Tablet",
      "category": "Electronics",
      "price": 15999,
      "stock_quantity": 8,
      "supplier": "ByteCom",
      "dimensions": { "h": 0.7, "w": 24.8, "wt": 490 }
   }
])

db.products.aggregate([
  {
    $group: {
      _id: "$supplier",
      total_stock: { $sum: "$stock_quantity" }
    }
  },
  {
    $project: {
      _id: 0,
      supplier: "$_id",
      total_stock: 1
    }
  },
  { $sort: { total_stock: -1, supplier: 1 } }
]);

db.products.aggregate([
  {
    $group: {
      _id: "$category",
      average_price: { $avg: "$price" }
    }
  },
  {
    $project: {
      _id: 0,
      category: "$_id",
      average_price: { $round: ["$average_price", 2] }
    }
  },
  { $sort: { average_price: -1, category: 1 } }
]);

db.products.aggregate([
  {
    $group: {
      _id: "$category",
      total_stock: { $sum: "$stock_quantity" }
    }
  },
  {
    $match: {
      total_stock: { $lt: 50 }   
    }
  },
  {
    $project: {
      _id: 0,
      category: "$_id",
      total_stock: 1
    }
  },
  { $sort: { total_stock: 1, category: 1 } } 
]);
