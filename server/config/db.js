import mongoose from 'mongoose';

let usingMongo = false;

export const isMongoConnected = () => usingMongo;

export const connectDB = async () => {
  const uri = process.env.MONGO_URI?.trim();
  if (!uri) {
    console.log('ℹ️  MONGO_URI not set — running with local JSON persistence (server/data/db.json)');
    usingMongo = false;
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
    usingMongo = true;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (err) {
    console.warn(`⚠️  MongoDB connection failed (${err.message}). Falling back to local JSON store.`);
    usingMongo = false;
    return false;
  }
};
