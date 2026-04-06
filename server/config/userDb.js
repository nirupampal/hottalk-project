import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

let userConnection = null;
let userConnectionPromise = null;

const connectUserDB = async () => {
  if (userConnection?.readyState === 1) {
    return userConnection;
  }

  if (userConnectionPromise) {
    return userConnectionPromise;
  }

  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is missing in .env");
    }

    const connection = mongoose.createConnection(uri, {
      dbName: process.env.USER_MONGODB_DB_NAME || "hottalk_user",
      serverSelectionTimeoutMS: 5000,
      family: 4,
    });

    userConnectionPromise = connection.asPromise().then((conn) => {
      userConnection = conn;
      console.log(`User MongoDB connected: ${conn.name}`);
      return conn;
    });

    return await userConnectionPromise;
  } catch (error) {
    console.error("User MongoDB connection error:");
    console.error(error);
    process.exit(1);
  }
};

export default connectUserDB;
