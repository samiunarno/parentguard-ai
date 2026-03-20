import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import { User } from '../models';
import bcrypt from 'bcryptjs';

export const getAllUsers = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) {
      return res.json({ success: true, data: [
        { _id: 'mock_user_id', name: 'Mock User', email: 'mock@example.com', role: 'admin', createdAt: new Date().toISOString() },
        { _id: 'mock_user_2', name: 'Regular User', email: 'user@example.com', role: 'user', createdAt: new Date().toISOString() }
      ] });
    }
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createUser = async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, password, role } = req.body;
    
    if (!process.env.MONGODB_URI) {
      return res.status(201).json({ success: true, data: { _id: Date.now().toString(), name, email, role, createdAt: new Date().toISOString() } });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'user'
    });

    const userObj = user.toObject() as any;
    delete userObj.password;

    res.status(201).json({ success: true, data: userObj });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateUser = async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, role, status, password } = req.body;
    
    if (!process.env.MONGODB_URI) {
      return res.json({ success: true, data: { _id: req.params.id, name, email, role, status } });
    }

    const updateData: any = { name, email, role };
    if (status) updateData.status = status;
    
    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    ).select('-password');

    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    
    res.json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) {
      return res.json({ success: true, data: { id: req.params.id } });
    }
    
    // Prevent deleting oneself
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot delete your own account' });
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    
    res.json({ success: true, data: { id: user._id } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
