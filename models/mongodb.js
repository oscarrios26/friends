import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Mongodb = new Schema(
  {
    error_message: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Mongodb", Mongodb);