import mongoose from "mongoose";
const Schema = mongoose.Schema;

const Files = new Schema({
	length: { type: Number },
	chunkSize: { type: Number },
	uploadDate: { timestamps: true },
	md5: { type: String },
	filename: { type: String },
	contentType: { type: String },
	aliases: { type: [String] },
});

export default mongoose.model("files", Files);
