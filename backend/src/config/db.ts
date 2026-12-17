import mongoose from "mongoose";

//MongoDB connection
const connectDB = async (): Promise<void> => {
  await mongoose.connect(process.env.MONGO_URI as string);
  console.log("MongoDB connected successfully");
};

export default connectDB;
