import mongoose from "mongoose";

const MONGODB_URI =
  process.env.PROD_MONGODB || "mongodb://127.0.0.1:27017/friendsDatabase";

mongoose.set('returnDocument', 'after')

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB Cloud Connected Successfully...');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
}
connectDB();

export default mongoose.connection;
