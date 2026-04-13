import mongoose from 'mongoose';

/**
 * Connects the application to MongoDB using Mongoose.
 * @returns {Promise<void>} Resolves when connection is established.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined in environment variables.');
  }

  await mongoose.connect(mongoUri);
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
};

export default connectDB;
