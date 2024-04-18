import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Post = new Schema(
	{
		post_msg: { type: String },
		date: { type: String, require: true },
		first_name: { type: String, require: true },
		last_name: { type: String, require: true },
		userId: { type: String },
		s3Img: { type: String },
		comments: [
			{
				first_name: { type: String },
				last_name: { type: String },
				id: { type: String },
				comment: { type: String },
				profilePic: { type: String },
				date: { type: String },
			},
		],
		likes: [String],
	},
	{ timestamps: true }
);

export default mongoose.model("posts", Post);
