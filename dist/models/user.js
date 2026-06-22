import mongoose from "mongoose";
const Schema = mongoose.Schema;
const User = new Schema({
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
    password_digest: {
        type: String,
        required: true,
        select: false,
    },
    reset_token: {
        type: String,
        required: false,
        select: false,
    },
    following: [
        {
            first_name: String,
            last_name: String,
            profile_pic: String,
            userId: String,
        },
    ],
    followed: [
        {
            first_name: String,
            last_name: String,
            profile_pic: String,
            userId: String,
        },
    ],
    bio: {
        gender: { type: String },
        relationshipStatus: { type: String },
        country: { type: String },
        state: { type: String },
        city: { type: String },
        key: { type: String },
    },
}, { timestamps: true });
export default mongoose.model("users", User);
//# sourceMappingURL=user.js.map