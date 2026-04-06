import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is missing in .env");
    }

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000, // fail fast if cannot connect
      family: 4, // ✅ forces IPv4 (fixes ECONNREFUSED SRV issue)
    });

    console.log(`✅ MongoDB connected (Atlas): ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB connection error:");
    console.error(error); // show full error (not just message)
    process.exit(1);
  }
};

export default connectDB;