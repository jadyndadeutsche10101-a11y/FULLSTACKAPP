import mongoose from 'mongoose';

/**
 * Opens the MongoDB connection used by the Express API.
 * @returns {Promise<void>}
 */
export default async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is missing. Add it to server/.env before starting the API.');
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(mongoUri);
  console.log('MongoDB connected');
}
