import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Comment = new Schema(
	{
		user_id: { type: String },
		post_id: { type: String },
		first_name: { type: String },
		last_name: { type: String },
		comment: { type: String },
		date: { type: String },
	},
	{ timestamps: true }
);
export default mongoose.model("comment", Comment);
