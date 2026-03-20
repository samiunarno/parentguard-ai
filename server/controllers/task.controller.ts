import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import { Task } from '../models';

export const getTasks = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) {
      return res.json({ success: true, data: [] });
    }
    const tasks = await Task.find({ user: req.user._id }).sort({ order: 1, createdAt: -1 });
    const formattedTasks = tasks.map(t => ({ ...t.toObject(), id: t._id }));
    res.json({ success: true, data: formattedTasks });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createTask = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) {
      return res.status(201).json({ success: true, data: { ...req.body, id: Date.now().toString() } });
    }
    // Get the highest order to append to the end
    const lastTask = await Task.findOne({ user: req.user._id }).sort({ order: -1 });
    const order = lastTask ? (lastTask as any).order + 1 : 0;
    
    const task = await Task.create({ ...req.body, user: req.user._id, order });
    res.status(201).json({ success: true, data: { ...task.toObject(), id: task._id } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) {
      return res.json({ success: true, data: { ...req.body, id: req.params.id } });
    }
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: { ...task.toObject(), id: task._id } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const reorderTasks = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) {
      return res.json({ success: true });
    }
    const { taskIds } = req.body; // Array of task IDs in the new order
    
    if (!Array.isArray(taskIds)) {
      return res.status(400).json({ success: false, message: 'taskIds must be an array' });
    }

    // Update each task's order
    const updates = taskIds.map((id, index) => 
      Task.updateOne({ _id: id, user: req.user._id }, { $set: { order: index } })
    );
    
    await Promise.all(updates);
    
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) {
      return res.json({ success: true });
    }
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: { id: task._id } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
