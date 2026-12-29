import mongoose from "mongoose";
const MONGO_URI = process.env.MONGO_URI!;
if (!MONGO_URI) {
  throw new Error("MONGO_URI is not defined");
}
let isConnected = false;
export const connectDB = async () => {
  if (isConnected) return;
  try {
    const db = await mongoose.connect(MONGO_URI);
    isConnected = db.connections[0].readyState === 1;
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};
