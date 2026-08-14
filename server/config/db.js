import mongoose from 'mongoose';

const connectDB = async () => {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/product_portfolio';
  try {
    const conn = await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`[Mongoose DB] Connected successfully to ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (error) {
    console.warn(`[Mongoose DB] Notice: Local MongoDB connection skipped (${error.message}). Operating with Mongoose Schema Fallback Store.`);
    return false;
  }
};

export default connectDB;
