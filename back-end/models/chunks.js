import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Chunks = new Schema(
	{
		files_id: { type: ObjectId, ref: "files" },
		n: { type: Number },
		data: { type: String },
	},
	{ timestamps: true }
);

export default mongoose.model("chunks", Chunks);
