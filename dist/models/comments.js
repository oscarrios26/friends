import mongoose from "mongoose";
const Schema = mongoose.Schema;
const Comment = new Schema({
    userId: { type: String },
    postId: { type: String },
    first_name: { type: String },
    last_name: { type: String },
    comment: { type: String },
    date: { type: String },
}, { timestamps: true });
export default mongoose.model("comment", Comment);
//# sourceMappingURL=comments.js.map