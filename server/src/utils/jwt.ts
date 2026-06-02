import jwt from 'jsonwebtoken';
import { config } from '../config';

export function generateToken(userId: string, email: string, role: string): string {
  return jwt.sign(
    { sub: userId, email, role },
    config.jwtSecret,
    { expiresIn: config.jwtExpirationMs / 1000 }
  );
}

export function validateToken(token: string): { userId: string; email: string; role: string } {
  const payload = jwt.verify(token, config.jwtSecret) as jwt.JwtPayload;
  return {
    userId: payload.sub as string,
    email: payload.email as string,
    role: payload.role as string,
  };
}
