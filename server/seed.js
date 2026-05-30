/**
 * Seed script — creates demo admin, user, and sample products
 * Usage: node server/seed.js
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: './server/.env' });

const User = require('./models/User');
const Product = require('./models/Product');

const products = [
  { name: 'iPhone 15 Pro', description: 'Latest Apple flagship with titanium design, A17 Pro chip, and 48MP camera system.', price: 134900, category: 'Electronics', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600', stock: 25 },
  { name: 'Sony WH-1000XM5', description: 'Industry-leading noise cancelling wireless headphones with 30hr battery life.', price: 29990, category: 'Electronics', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600', stock: 40 },
  { name: 'Nike Air Max 270', description: 'Iconic sneaker with large Air unit for all-day comfort and street-ready style.', price: 12995, category: 'Clothing', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', stock: 60 },
  { name: 'Atomic Habits', description: 'James Clear\'s #1 bestseller on building good habits and breaking bad ones.', price: 599, category: 'Books', image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600', stock: 150 },
  { name: 'MacBook Air M2', description: 'Supercharged by M2 chip. Strikingly thin design with 18-hour battery.', price: 114900, category: 'Electronics', image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600', stock: 15 },
  { name: 'Yoga Mat Premium', description: 'Non-slip 6mm thick exercise mat with alignment lines. Eco-friendly TPE material.', price: 1299, category: 'Sports', image: 'https://images.unsplash.com/photo-1601925228008-8cff1e9ed1bd?w=600', stock: 80 },
  { name: 'Levi\'s 511 Slim Jeans', description: 'Classic slim fit jeans with stretch technology for all-day comfort.', price: 3499, category: 'Clothing', image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=600', stock: 90 },
  { name: 'Instant Pot Duo 7-in-1', description: 'Multi-use pressure cooker, slow cooker, rice cooker, steamer, and more.', price: 8999, category: 'Home & Garden', image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600', stock: 35 },
  { name: 'LEGO Star Wars Set', description: 'Build the Millennium Falcon with 1351 pieces. Ages 9+.', price: 7499, category: 'Toys', image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600', stock: 20 },
  { name: 'Vitamin C Serum', description: 'Brightening 20% Vitamin C serum with hyaluronic acid for glowing skin.', price: 849, category: 'Beauty', image: 'https://images.unsplash.com/photo-1556228578-dd230982bc8a?w=600', stock: 120 },
  { name: 'Samsung 4K Smart TV 55"', description: '55-inch Crystal UHD 4K Smart TV with Alexa built-in.', price: 54990, category: 'Electronics', image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600', stock: 10 },
  { name: 'The Psychology of Money', description: 'Morgan Housel\'s timeless lessons on wealth, greed, and happiness.', price: 499, category: 'Books', image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=600', stock: 200 },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin
    await User.create({ name: 'Admin User', email: 'admin@shopnest.com', password: 'admin123', role: 'admin' });
    console.log('👤 Admin created: admin@shopnest.com / admin123');

    // Create demo user
    await User.create({ name: 'Demo User', email: 'user@shopnest.com', password: 'user123', role: 'user' });
    console.log('👤 User created: user@shopnest.com / user123');

    // Create products
    await Product.insertMany(products);
    console.log(`📦 ${products.length} products seeded`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
