import mongoose from "mongoose";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/friendsDatabase";

mongoose.set('returnDocument', 'after')

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
  } catch (error) {
    process.exit(1);
  }
}
connectDB();

export default mongoose.connection;
