import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Poty = new Schema(
	{
		post_msg: { type: String },
		date: { type: String, require: true },
		picture: { type: String },
		userId: { type: String, require: true },
	},
	{ timestamps: true }
);
export default mongoose.model("poty", Poty);
