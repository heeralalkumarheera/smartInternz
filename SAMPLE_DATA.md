# Sample Data Setup for Testing

This document provides sample data you can use to populate your MongoDB database for testing the Natural Language Interface.

## Option 1: Using MongoDB Shell

Connect to your MongoDB and run these commands:

```javascript
// Switch to database
use nl_database

// 1. Customers Collection
db.customers.insertMany([
  {
    name: "John Doe",
    email: "john.doe@example.com",
    city: "Delhi",
    age: 30,
    phone: "+91-9876543210",
    joinDate: new Date("2023-01-15"),
    isPremium: true
  },
  {
    name: "Jane Smith",
    email: "jane.smith@example.com",
    city: "Mumbai",
    age: 25,
    phone: "+91-9876543211",
    joinDate: new Date("2023-03-20"),
    isPremium: false
  },
  {
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    city: "Delhi",
    age: 35,
    phone: "+91-9876543212",
    joinDate: new Date("2023-02-10"),
    isPremium: true
  },
  {
    name: "Alice Williams",
    email: "alice.w@example.com",
    city: "Bangalore",
    age: 28,
    phone: "+91-9876543213",
    joinDate: new Date("2023-04-05"),
    isPremium: false
  },
  {
    name: "Charlie Brown",
    email: "charlie.b@example.com",
    city: "Mumbai",
    age: 32,
    phone: "+91-9876543214",
    joinDate: new Date("2023-05-12"),
    isPremium: true
  }
])

// 2. Products Collection
db.products.insertMany([
  {
    name: "Laptop",
    category: "Electronics",
    price: 50000,
    stock: 15,
    brand: "Dell",
    rating: 4.5,
    isAvailable: true
  },
  {
    name: "Wireless Mouse",
    category: "Accessories",
    price: 500,
    stock: 50,
    brand: "Logitech",
    rating: 4.2,
    isAvailable: true
  },
  {
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 1500,
    stock: 30,
    brand: "Corsair",
    rating: 4.7,
    isAvailable: true
  },
  {
    name: "27-inch Monitor",
    category: "Electronics",
    price: 15000,
    stock: 8,
    brand: "LG",
    rating: 4.6,
    isAvailable: true
  },
  {
    name: "USB Cable",
    category: "Accessories",
    price: 200,
    stock: 100,
    brand: "Generic",
    rating: 3.8,
    isAvailable: true
  },
  {
    name: "Gaming Headset",
    category: "Electronics",
    price: 3000,
    stock: 20,
    brand: "HyperX",
    rating: 4.4,
    isAvailable: true
  },
  {
    name: "Webcam",
    category: "Electronics",
    price: 2500,
    stock: 12,
    brand: "Logitech",
    rating: 4.3,
    isAvailable: true
  },
  {
    name: "Laptop Bag",
    category: "Accessories",
    price: 800,
    stock: 25,
    brand: "HP",
    rating: 4.0,
    isAvailable: true
  }
])

// 3. Orders Collection
db.orders.insertMany([
  {
    orderId: "ORD001",
    customerId: 1,
    customerName: "John Doe",
    product: "Laptop",
    quantity: 1,
    amount: 50000,
    status: "Delivered",
    orderDate: new Date("2024-01-15"),
    deliveryDate: new Date("2024-01-20")
  },
  {
    orderId: "ORD002",
    customerId: 2,
    customerName: "Jane Smith",
    product: "Wireless Mouse",
    quantity: 2,
    amount: 1000,
    status: "Delivered",
    orderDate: new Date("2024-01-18"),
    deliveryDate: new Date("2024-01-22")
  },
  {
    orderId: "ORD003",
    customerId: 1,
    customerName: "John Doe",
    product: "Mechanical Keyboard",
    quantity: 1,
    amount: 1500,
    status: "Delivered",
    orderDate: new Date("2024-01-20"),
    deliveryDate: new Date("2024-01-24")
  },
  {
    orderId: "ORD004",
    customerId: 3,
    customerName: "Bob Johnson",
    product: "27-inch Monitor",
    quantity: 1,
    amount: 15000,
    status: "Processing",
    orderDate: new Date("2024-02-01"),
    deliveryDate: null
  },
  {
    orderId: "ORD005",
    customerId: 4,
    customerName: "Alice Williams",
    product: "Gaming Headset",
    quantity: 1,
    amount: 3000,
    status: "Shipped",
    orderDate: new Date("2024-02-05"),
    deliveryDate: null
  }
])

// 4. Sales Collection
db.sales.insertMany([
  {
    month: "January",
    year: 2024,
    totalSales: 67500,
    numberOfOrders: 5,
    topProduct: "Laptop",
    topCategory: "Electronics"
  },
  {
    month: "February",
    year: 2024,
    totalSales: 18000,
    numberOfOrders: 2,
    topProduct: "27-inch Monitor",
    topCategory: "Electronics"
  },
  {
    month: "December",
    year: 2023,
    totalSales: 125000,
    numberOfOrders: 15,
    topProduct: "Laptop",
    topCategory: "Electronics"
  }
])

// Verify data insertion
print("\n✅ Sample data inserted successfully!\n")
print("Collections created:")
print("- customers: " + db.customers.count() + " documents")
print("- products: " + db.products.count() + " documents")
print("- orders: " + db.orders.count() + " documents")
print("- sales: " + db.sales.count() + " documents")
```

## Option 2: Using MongoDB Compass

1. Open MongoDB Compass
2. Connect to your database
3. Create database: `nl_database`
4. Create collections: `customers`, `products`, `orders`, `sales`
5. Use "Add Data" → "Import File" or manually add documents using the JSON data above

## Option 3: Using Node.js Script

Create a file `seedDatabase.js` in your backend folder:

```javascript
require('dotenv').config();
const mongoose = require('mongoose');

const sampleData = {
  customers: [
    // Copy customers data from above
  ],
  products: [
    // Copy products data from above
  ],
  orders: [
    // Copy orders data from above
  ],
  sales: [
    // Copy sales data from above
  ]
};

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await mongoose.connection.db.dropDatabase();
    console.log('Database cleared');

    // Insert new data
    for (const [collection, data] of Object.entries(sampleData)) {
      await mongoose.connection.collection(collection).insertMany(data);
      console.log(`✅ Inserted ${data.length} documents into ${collection}`);
    }

    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
```

Run it with:
```bash
node seedDatabase.js
```

## Example Queries to Test

Once you have the sample data, try these queries:

### Basic Queries
- "Show all customers"
- "List all products"
- "Show all orders"

### Filtered Queries
- "Show customers from Delhi"
- "Find products in Electronics category"
- "Show products with price greater than 1000"
- "List orders with status Delivered"

### Counting
- "How many customers do we have?"
- "Count products in Accessories category"
- "How many orders are processing?"

### Sorting and Limiting
- "Show top 5 products by price"
- "List customers ordered by age"
- "Show latest 3 orders"

### Aggregation
- "Show total sales in January"
- "Find most expensive product"
- "Show customers who made purchases"

## Cleaning Up

To remove all sample data:

```javascript
// MongoDB Shell
use nl_database
db.dropDatabase()
```

Or to remove specific collections:

```javascript
db.customers.deleteMany({})
db.products.deleteMany({})
db.orders.deleteMany({})
db.sales.deleteMany({})
```

## Adding More Data

Feel free to add more documents to these collections to test various scenarios. The natural language interface will adapt to your data structure automatically.

## Tips

1. **Consistent Field Names**: Use consistent naming across documents
2. **Date Fields**: Use proper Date objects for date fields
3. **Numeric Fields**: Ensure prices, counts are numbers, not strings
4. **Boolean Fields**: Use true/false for boolean values
5. **References**: Consider using consistent ID structures for related data

Happy testing! 🚀
