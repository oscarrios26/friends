import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Post = new Schema(
	{
		post_msg: { type: String, require: true },
		userId: { type: Schema.Types.ObjectId, ref: "users" },
		date: { type: String, require: true },
	},
	{ timestamps: true }
);
export default mongoose.model("posts1", Post);
