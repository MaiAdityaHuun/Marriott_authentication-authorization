import bcrypt from 'bcryptjs';
import { User } from '../models/User';
import { generateToken } from '../utils/jwt';

export async function register(name: string, email: string, password: string) {
  // Check if email already exists
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw { status: 409, message: 'Email already in use' };
  }

  // Hash password and save user
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    passwordHash,
    role: 'user', // normal users always get role = user
  });

  const token = generateToken(user._id.toString(), user.email, user.role);
  return {
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}

export async function login(email: string, password: string) {
  // Find user
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw { status: 401, message: 'Invalid email or password' };
  }

  // Check password
  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    throw { status: 401, message: 'Invalid email or password' };
  }

  const token = generateToken(user._id.toString(), user.email, user.role);
  return {
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role, // returns role so frontend can redirect
    },
  };
}
