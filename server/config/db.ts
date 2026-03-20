import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      console.warn('⚠️ MONGODB_URI is not defined in environment variables.');
      console.warn('⚠️ Skipping MongoDB connection. API calls requiring DB will fail.');
      return;
    }
    await mongoose.connect(uri);
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    // Let the server run so frontend is accessible, but log the error
  }
};
