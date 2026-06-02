import { Router, Request, Response } from 'express';
import { register, login } from '../services/authService';
import { requireAuth, requireAdmin, AuthRequest } from '../middleware/authMiddleware';

const router = Router();

// POST /auth/register — normal users only
router.post('/register', async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400).json({ message: 'Name, email and password are required' });
    return;
  }
  if (password.length < 8) {
    res.status(400).json({ message: 'Password must be at least 8 characters' });
    return;
  }
  try {
    const result = await register(name, email, password);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
  }
});

// POST /auth/login — both admin and user
router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ message: 'Email and password are required' });
    return;
  }
  try {
    const result = await login(email, password);
    res.status(200).json(result);
  } catch (err: any) {
    res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
  }
});

// GET /auth/me — get current logged in user (protected)
router.get('/me', requireAuth, (req: AuthRequest, res: Response) => {
  res.json({ user: req.user });
});

// GET /auth/admin-check — only admin can access (protected + admin only)
router.get('/admin-check', requireAuth, requireAdmin, (req: AuthRequest, res: Response) => {
  res.json({ message: 'You are an admin', user: req.user });
});

export default router;
