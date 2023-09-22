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
		birthday: {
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
		posts: [{ type: Schema.Types.ObjectId, ref: "posts1" }],
		bio: {
			profile_pic: {
				type: String,
			},
			city: {
				type: String,
			},
			hobbies: {
				type: [String],
			},
		},
		roles: {
			type: [String],
			enum: ["basic", "admin"],
			default: ["basic"],
		},
		password_digest: {
			type: String,
			required: true,
			select: false,
		},
	},
	{ timestamps: true, toJSON: { virtuals: true } }
);

export default mongoose.model("users", User);
