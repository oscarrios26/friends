import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Bio = new Schema(
	{
		profilePic: { type: String },
		gender: { type: String },
		relationshipStatus: { type: String },
		country: { type: String },
		state: { type: String },
		city: { type: String },
		userId: { type: String, require: true },
	},
	{ collection: "bio" },
	{ timestamps: true }
);

export default mongoose.model("bio", Bio);
