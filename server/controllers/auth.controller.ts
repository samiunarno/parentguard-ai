import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models';
import { AuthRequest } from '../middlewares/auth.middleware';

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '30d' });
};

export const signup = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide all fields' });
    }

    // Mock mode if no DB
    if (!process.env.MONGODB_URI) {
      return res.status(201).json({
        success: true,
        message: 'Registration successful! Please wait for admin approval.',
        user: { id: 'mock_id', name, email, status: 'pending' }
      });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const userCount = await User.countDocuments();
    const isFirstUser = userCount === 0;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ 
      name, 
      email, 
      password: hashedPassword,
      role: isFirstUser ? 'admin' : 'user',
      status: isFirstUser ? 'approved' : 'pending'
    });
    
    res.status(201).json({
      success: true,
      message: isFirstUser ? 'Admin account created successfully!' : 'Registration successful! Please wait for admin approval.',
      isApproved: isFirstUser,
      token: isFirstUser ? generateToken(user._id.toString()) : undefined,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, status: user.status }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    
    // Mock mode if no DB
    if (!process.env.MONGODB_URI) {
      return res.json({
        success: true,
        token: generateToken('mock_id'),
        user: { id: 'mock_id', name: 'Mock User', email, role: 'admin' }
      });
    }

    const user = await User.findOne({ email });
    if (user && user.password && (await bcrypt.compare(password, user.password))) {
      if (user.status === 'pending') {
        return res.status(403).json({ success: false, message: 'Your account is pending admin approval.' });
      }
      if (user.status === 'rejected') {
        return res.status(403).json({ success: false, message: 'Your account has been rejected by an admin.' });
      }

      res.json({
        success: true,
        token: generateToken(user._id.toString()),
        user: { id: user._id, name: user.name, email: user.email, role: user.role, status: user.status }
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Not authorized' });
  }
  res.json({ 
    success: true, 
    user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } 
  });
};

export const logout = (req: Request, res: Response) => {
  res.json({ success: true, message: 'Logged out successfully' });
};
