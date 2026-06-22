import mongoose from "mongoose";
const Schema = mongoose.Schema;
const ErrorLogs = new Schema({
    error_message: {
        type: String,
    },
    user_id: {
        type: String,
    }
}, { timestamps: true });
export default mongoose.model("errorLogs", ErrorLogs);
//# sourceMappingURL=errorLogs.js.map