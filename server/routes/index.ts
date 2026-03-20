import { Router } from 'express';
import { signup, login, getMe, logout } from '../controllers/auth.controller';
import { getTasks, createTask, updateTask, reorderTasks, deleteTask } from '../controllers/task.controller';
import { getEvents, createEvent, getDocuments, createDocument, scanDocumentForTags, getFamily, createFamilyMember, getSettings, updateSettings, scanDocument, confirmScan } from '../controllers/general.controller';
import { getAllUsers, createUser, updateUser, deleteUser } from '../controllers/admin.controller';
import { protect, admin } from '../middlewares/auth.middleware';

const router = Router();

// Auth
router.post('/auth/signup', signup);
router.post('/auth/login', login);
router.post('/auth/logout', logout);
router.get('/auth/me', protect, getMe);

// Admin User Management
router.route('/admin/users')
  .get(protect, admin, getAllUsers)
  .post(protect, admin, createUser);
router.route('/admin/users/:id')
  .patch(protect, admin, updateUser)
  .delete(protect, admin, deleteUser);

// Tasks
router.route('/tasks')
  .get(protect, getTasks)
  .post(protect, createTask);
router.post('/tasks/reorder', protect, reorderTasks);
router.route('/tasks/:id')
  .patch(protect, updateTask)
  .delete(protect, deleteTask);

// Calendar
router.route('/calendar')
  .get(protect, getEvents)
  .post(protect, createEvent);

// Backpack
router.route('/backpack')
  .get(protect, getDocuments)
  .post(protect, createDocument);
router.post('/backpack/scan', protect, scanDocumentForTags);

// Family
router.route('/family')
  .get(protect, getFamily)
  .post(protect, createFamilyMember);

// Settings
router.route('/settings')
  .get(protect, getSettings)
  .patch(protect, updateSettings);

// Scanner
router.post('/scan/upload', protect, scanDocument);
router.post('/scan/confirm', protect, confirmScan);

// Health
router.get('/health', (req, res) => res.json({ status: 'ok', message: 'Industrial API Running' }));

export default router;
