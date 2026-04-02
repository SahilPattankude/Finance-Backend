require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user.model');
const FinancialRecord = require('./models/record.model');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB...');

  // Clear existing data
  await User.deleteMany({});
  await FinancialRecord.deleteMany({});
  console.log('Cleared existing data...');

  // Create 3 users - one per role
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@finance.com',
    password: await bcrypt.hash('Admin@123', 10),
    role: 'admin',
  });

  await User.create({
    name: 'Analyst User',
    email: 'analyst@finance.com',
    password: await bcrypt.hash('Analyst@123', 10),
    role: 'analyst',
  });

  await User.create({
    name: 'Viewer User',
    email: 'viewer@finance.com',
    password: await bcrypt.hash('Viewer@123', 10),
    role: 'viewer',
  });

  console.log('Users created...');

  // Create 20 sample financial records
  const categories = ['Salary', 'Food', 'Rent', 'Utilities', 'Freelance', 'Travel', 'Shopping', 'Medical'];

  const records = Array.from({ length: 20 }, (_, i) => ({
    amount: Math.floor(Math.random() * 5000) + 100,
    type: i % 3 === 0 ? 'income' : 'expense',
    category: categories[i % categories.length],
    date: new Date(Date.now() - i * 7 * 24 * 60 * 60 * 1000),
    notes: `Sample record ${i + 1}`,
    createdBy: admin._id,
  }));

  await FinancialRecord.insertMany(records);
  console.log('Financial records created...');

  console.log('\n✅ Seed complete! Test accounts:');
  console.log('Admin    → admin@finance.com    / Admin@123');
  console.log('Analyst  → analyst@finance.com  / Analyst@123');
  console.log('Viewer   → viewer@finance.com   / Viewer@123');

  process.exit(0);
};

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});