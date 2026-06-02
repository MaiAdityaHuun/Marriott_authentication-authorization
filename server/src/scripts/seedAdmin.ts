import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from '../models/User';

const MONGODB_URI = 'mongodb://localhost:27017/marriott_auth';

const ADMIN = {
  name: 'Aditya Kumar',
  email: 'aditya2026@gmail.com',
  password: 'helloworld',
  role: 'admin' as const,
};

async function seedAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const existing = await User.findOne({ email: ADMIN.email });
    if (existing) {
      console.log('Admin already exists:', ADMIN.email);
      process.exit(0);
    }

    const passwordHash = await bcrypt.hash(ADMIN.password, 10);
    await User.create({
      name: ADMIN.name,
      email: ADMIN.email,
      passwordHash,
      role: ADMIN.role,
    });

    console.log('✅ Admin created successfully!');
    console.log('   Email   :', ADMIN.email);
    console.log('   Password:', ADMIN.password);
    console.log('   Role    : admin');
    process.exit(0);
  } catch (err) {
    console.error('Failed to seed admin:', err);
    process.exit(1);
  }
}

seedAdmin();
