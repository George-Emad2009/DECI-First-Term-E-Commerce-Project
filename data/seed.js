const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('../models/category');
const Product = require('../models/product');

// Load env variables
dotenv.config({ path: './.env' });

const sampleCategories = [
  { name: 'electronics', description: 'gadgets, devices, and tech gear' },
  { name: 'clothing', description: 'apparel, shoes, and accessories' },
  { name: 'books', description: 'novels, textbooks, and comics' }
];

const seedData = async () => {
  try {
    // 3.1 & 3.2: Connect and Cleanup Before Seeding
    await mongoose.connect(process.env.MONGO_URI);
    console.log('connected to database for seeding...');
    
    await Category.deleteMany();
    await Product.deleteMany();
    console.log('old data cleared successfully!');

    // 3.3: Seed Data Content
    // First, insert categories so we can get their generated ObjectIds
    const createdCategories = await Category.insertMany(sampleCategories);
    console.log('categories seeded!');

    // Map category names to their new database IDs
    const electronicsId = createdCategories.find(c => c.name === 'electronics')._id;
    const clothingId = createdCategories.find(c => c.name === 'clothing')._id;

    const sampleProducts = [
      {
        name: 'gaming laptop',
        description: 'high performance laptop with rgb keyboard',
        price: 1200,
        stock: 15,
        category: electronicsId
      },
      {
        name: 'wireless mouse',
        description: 'ergonomic 2.4ghz wireless optical mouse',
        price: 25,
        stock: 50,
        category: electronicsId
      },
      {
        name: 'hoodie',
        description: 'comfortable oversized cotton hoodie',
        price: 45,
        stock: 30,
        category: clothingId
      }
    ];

    await Product.insertMany(sampleProducts);
    console.log('products seeded!');

    // 3.4: Cleanup & Logging
    console.log('database successfully seeded with fresh data!');
    process.exit(0);
  } catch (error) {
    console.error(`error during seeding: ${error.message}`);
    process.exit(1);
  }
};

seedData();