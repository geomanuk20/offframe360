import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Users } from '../models/index.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const signToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET || 'offframe360_super_secret_key_change_in_prod',
    { expiresIn: '7d' }
  );

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const user = await Users.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const { password: _, ...safeUser } = user;
    return res.json({ token: signToken(user), user: safeUser });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, company, phone } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    const existing = await Users.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(400).json({ message: 'Account with this email already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await Users.create({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: 'client',
      company: company || '',
      phone: phone || '',
      status: 'active',
    });
    const { password: _, ...safeUser } = user;
    return res.status(201).json({ token: signToken(user), user: safeUser });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

router.get('/me', protect, (req, res) => {
  res.json({ user: req.user });
});

export default router;
