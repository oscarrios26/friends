import mongoose from "mongoose";
const Schema = mongoose.Schema;

const CommentSchema = new Schema(
	{
		user_id: {
			type: Schema.Types.ObjectId,
			ref: "users",
			required: true,
		},
		comment_msg: {
			type: String,
			required: true,
			trim: true,
		}
	},
	{ _id: true, timestamps: true }
);

const Post = new Schema(
	{
		post_msg: { type: String, trim: true },
		user_id: {
			type: Schema.Types.ObjectId,
			ref: "users",
			required: true
		},
		s3_img: { type: String, trim: true },
		likes: [
			{
				type: Schema.Types.ObjectId,
				ref: "users"
			}
		],
		comments: [CommentSchema]
	},
	{ timestamps: true }
);

export default mongoose.model("posts", Post);
