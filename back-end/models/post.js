import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Post = new Schema(
	{
		post_msg: { type: String },
		date: { type: String, require: true },
		myFile: { type: String },
		userId: { type: Schema.Types.ObjectId, ref: "users", require: true },
	},
	{ timestamps: true }
);
export default mongoose.model("posts", Post);
