import mongoose from 'mongoose';

export async function connectDatabase(uri) {
  if (!uri) throw new Error('MONGODB_URI is required');
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
}

export const isConnected = () => mongoose.connection.readyState === 1;
export const disconnectDatabase = () => mongoose.disconnect();
