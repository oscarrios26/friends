import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Post = new Schema(
	{
		post_msg: { type: String },
		userId: { type: Schema.Types.ObjectId, ref: "users" },
		date: { type: String, require: true },
		myFile: { type: String },
	},
	{ timestamps: true }
);
export default mongoose.model("posts1", Post);
