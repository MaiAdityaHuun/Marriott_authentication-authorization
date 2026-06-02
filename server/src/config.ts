import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '4000'),
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/marriott_auth',
  jwtSecret: process.env.JWT_SECRET || 'marriott_super_secret_key_2026_minimum_32_chars',
  jwtExpirationMs: parseInt(process.env.JWT_EXPIRATION_MS || '86400000'),
};
