/**
 * Seed Script - Initialize database with default products and admin user
 * Run: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');

async function seed() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // ==================== SEED ADMIN USER ====================
        const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL || 'admin@wildball.com' });
        if (!adminExists) {
            await User.create({
                name: process.env.ADMIN_NAME || 'Admin',
                email: process.env.ADMIN_EMAIL || 'admin@wildball.com',
                password: process.env.ADMIN_PASSWORD || 'admin123',
                role: 'admin',
                phone: '+880 1700000000',
                address: 'Wildball HQ, Dhaka'
            });
            console.log('✅ Admin user created (admin@wildball.com / admin123)');
        } else {
            console.log('ℹ️  Admin user already exists');
        }

        // ==================== SEED DEMO CUSTOMER ====================
        const demoExists = await User.findOne({ email: 'customer@wildball.com' });
        if (!demoExists) {
            await User.create({
                name: 'Abir Rahman',
                email: 'customer@wildball.com',
                password: 'customer123',
                role: 'customer',
                phone: '+880 1712345678',
                address: '123 Dhanmondi, Dhaka'
            });
            console.log('✅ Demo customer created (customer@wildball.com / customer123)');
        } else {
            console.log('ℹ️  Demo customer already exists');
        }

        // ==================== SEED PRODUCTS ====================
        const productCount = await Product.countDocuments();
        if (productCount === 0) {
            const products = [
                {
                    name: 'Pro Performance Shoes',
                    price: 129.99,
                    emoji: '👟',
                    badge: 'New',
                    stock: 50,
                    sold: 12,
                    desc: 'Elite basketball shoes with superior cushioning and ankle support',
                    category: 'footwear'
                },
                {
                    name: 'Official Game Ball',
                    price: 49.99,
                    emoji: '🏀',
                    badge: 'Best Seller',
                    stock: 120,
                    sold: 87,
                    desc: 'Professional-grade basketball approved for tournament play',
                    category: 'equipment'
                },
                {
                    name: 'Performance Jersey',
                    price: 59.99,
                    emoji: '👕',
                    badge: 'Hot',
                    stock: 75,
                    sold: 34,
                    desc: 'Moisture-wicking athletic wear for maximum comfort and style',
                    category: 'apparel'
                },
                {
                    name: 'Basketball Backpack',
                    price: 79.99,
                    emoji: '🎒',
                    badge: 'Popular',
                    stock: 60,
                    sold: 45,
                    desc: 'Spacious sports backpack with separate shoe compartment and ball holder',
                    category: 'accessories'
                },
                {
                    name: 'Training Shorts',
                    price: 39.99,
                    emoji: '🩳',
                    badge: 'Sale',
                    stock: 90,
                    sold: 63,
                    desc: 'Lightweight breathable shorts perfect for intense training sessions',
                    category: 'apparel'
                },
                {
                    name: 'Basketball Headband',
                    price: 14.99,
                    emoji: '🏋️',
                    badge: 'New',
                    stock: 200,
                    sold: 110,
                    desc: 'Sweat-absorbing headband with Wildball logo for game day comfort',
                    category: 'accessories'
                }
            ];

            await Product.insertMany(products);
            console.log(`✅ ${products.length} products seeded`);
        } else {
            console.log(`ℹ️  ${productCount} products already exist`);
        }

        console.log('\n🎉 Seed completed successfully!\n');
        console.log('Login Credentials:');
        console.log('  Admin:    admin@wildball.com / admin123');
        console.log('  Customer: customer@wildball.com / customer123\n');

        process.exit(0);
    } catch (error) {
        console.error('Seed error:', error);
        process.exit(1);
    }
}

seed();
