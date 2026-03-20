import mongoose, { Schema, Document } from 'mongoose';

// --- USER MODEL ---
export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: string;
  status: string;
  settings: any;
}
const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  settings: { type: Object, default: {
    emailNotifications: true,
    pushNotifications: true,
    weeklyDigest: false,
    autoCategorize: true,
    twoFactor: false,
    biometricLogin: true,
    language: 'en',
    timezone: 'Europe/Dublin',
    dateFormat: 'MM/DD/YYYY',
    privacy: { dataUsageConsent: true, aiFeaturesConsent: true, thirdPartySharing: false }
  }}
}, { timestamps: true });
export const User = mongoose.model<IUser>('User', UserSchema);

// --- TASK MODEL ---
const TaskSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  child: { type: String },
  due: { type: String },
  priority: { type: String, enum: ['urgent', 'upcoming', 'optional', 'low'], default: 'upcoming' },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  source: { type: String, default: 'manual' },
  order: { type: Number, default: 0 }
}, { timestamps: true });
export const Task = mongoose.model('Task', TaskSchema);

// --- EVENT MODEL ---
const EventSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  child: { type: String },
  time: { type: String },
  date: { type: String },
  type: { type: String }
}, { timestamps: true });
export const Event = mongoose.model('Event', EventSchema);

// --- DOCUMENT MODEL ---
const DocumentSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  date: { type: String },
  type: { type: String },
  size: { type: String },
  tags: [{ type: String }]
}, { timestamps: true });
export const Doc = mongoose.model('Document', DocumentSchema);

// --- FAMILY MEMBER MODEL ---
const FamilyMemberSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  role: { type: String },
  email: { type: String },
  access: { type: String }
}, { timestamps: true });
export const FamilyMember = mongoose.model('FamilyMember', FamilyMemberSchema);
