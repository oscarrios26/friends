import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Bio = new Schema(
	{
		profilePic: { type: String },
		relationshipStatus: { type: String },
		city: { type: String },
		userId: { type: String, require: true },
	},
	{ collection: "bio" },
	{ timestamps: true }
);

export default mongoose.model("bio", Bio);
