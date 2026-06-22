import mongoose from "mongoose";
const MONGODB_URI = process.env.PROD_MONGODB || "mongodb://127.0.0.1:27017/friendsDatabase";
mongoose.set('returnDocument', 'after');
mongoose
    .connect(MONGODB_URI)
    .catch((error) => console.error("Error connecting to MongoDB:", error.message));
export default mongoose.connection;
//# sourceMappingURL=connection.js.map