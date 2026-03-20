import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import { Event, Doc, FamilyMember, User, Task } from '../models';

// Calendar
export const getEvents = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ success: true, data: [] });
    const events = await Event.find({ user: req.user._id });
    res.json({ success: true, data: events.map(e => ({ ...e.toObject(), id: e._id })) });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createEvent = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ success: true, data: { ...req.body, id: Date.now().toString() } });
    const event = await Event.create({ ...req.body, user: req.user._id });
    res.json({ success: true, data: { ...event.toObject(), id: event._id } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Backpack
export const getDocuments = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ success: true, data: [] });
    const docs = await Doc.find({ user: req.user._id });
    res.json({ success: true, data: docs.map(d => ({ ...d.toObject(), id: d._id })) });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createDocument = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ success: true, data: { ...req.body, id: Date.now().toString() } });
    const doc = await Doc.create({ ...req.body, user: req.user._id });
    res.json({ success: true, data: { ...doc.toObject(), id: doc._id } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const scanDocumentForTags = async (req: AuthRequest, res: Response) => {
  try {
    // Simulate AI processing delay
    setTimeout(() => {
      // Mock AI tag suggestions based on a hypothetical document content
      const suggestedTags = ['School', 'Permission Slip', 'Urgent', 'Tommy'];
      res.json({
        success: true,
        data: {
          tags: suggestedTags
        }
      });
    }, 1500);
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Family
export const getFamily = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ success: true, data: [] });
    const members = await FamilyMember.find({ user: req.user._id });
    res.json({ success: true, data: members.map(m => ({ ...m.toObject(), id: m._id })) });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createFamilyMember = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ success: true, data: { ...req.body, id: Date.now().toString() } });
    const member = await FamilyMember.create({ ...req.body, user: req.user._id });
    res.json({ success: true, data: { ...member.toObject(), id: member._id } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Settings
export const getSettings = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ success: true, data: {} });
    res.json({ success: true, data: req.user.settings });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateSettings = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ success: true, data: req.body });
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { settings: { ...req.user.settings, ...req.body } },
      { new: true }
    );
    res.json({ success: true, data: user?.settings });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Scanner (Mock AI processing)
export const scanDocument = async (req: AuthRequest, res: Response) => {
  try {
    setTimeout(() => {
      res.json({
        success: true,
        data: {
          events: [{ title: 'Class Trip to Museum', date: '2026-03-25', child: 'Tommy', time: '08:00', type: 'school' }],
          tasks: [{ title: 'Pay €20 for Museum Trip', due: '2026-03-20', child: 'Tommy', priority: 'urgent', source: 'ai' }]
        }
      });
    }, 2000);
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const confirmScan = async (req: AuthRequest, res: Response) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ success: true });
    const { newEvents, newTasks } = req.body;
    if (newEvents) {
      for (const e of newEvents) await Event.create({ ...e, user: req.user._id });
    }
    if (newTasks) {
      for (const t of newTasks) await Task.create({ ...t, user: req.user._id, status: 'pending' });
    }
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
