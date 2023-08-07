import mongoose from "mongoose";
const Schema = mongoose.Schema;

const User = new Schema(
	{
		first_name: {
			type: String,
			require: true,
		},
		last_name: {
			type: String,
			require: true,
		},
		date_of_birth: {
			type: String,
			require: true,
		},
		username: {
			type: String,
			require: [true, "can't be blank"],
		},
		email: {
			type: String,
			required: true,
			match: /.+\@.+\..+/,
			unique: true,
		},
		roles: {
			type: [String],
			enum: ["basic", "admin"],
			default: ["basic"],
		},
		password_digest: { type: String, required: true, select: false },
	},
	{ timestamps: true }
);
export default mongoose.model("users", User);
