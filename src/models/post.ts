import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Post = new Schema(
	{
		post_msg: { type: String },
		date: { type: String, require: true },
		first_name: { type: String, require: true },
		last_name: { type: String, require: true },
		user_id: { type: String },
		s3_img: { type: String },
		likes: [String],
	},
	{ timestamps: true }
);

export default mongoose.model("posts", Post);
