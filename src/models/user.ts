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
        user_id: String,
      },
    ],
    followed: [
      {
        user_id: String,
      },
    ],
    following_status: {
      type: Boolean,
      default: false,
    },
    bio: {
      gender: { type: String },
      relationship_status: { type: String },
      country: { type: String },
      state: { type: String },
      city: { type: String },
      key: { type: String },
    },
    refresh_token: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("users", User);