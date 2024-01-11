import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Bio = new Schema(
	{
		profilePic: { type: String },
		relationshipStatus: {
			type: [String],
			enum: [
				"single",
				"In a relationship",
				"Engaged",
				"Married",
				"Widowed",
				"Separated",
				"Divorced",
			],
			default: ["single"],
		},
		city: { type: String },
		userId: {
			userId: { type: Schema.Types.ObjectId, ref: "users" },
			require: true,
		},
	},
	{ timestamps: true }
);

export default mongoose.model("bio", Bio);
