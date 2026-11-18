import mongoose from "mongoose";
const Schema = mongoose.Schema;

const User = new Schema(
  {
    first_name: {
      type: String,
      required: true,
      trim: true,
    },
    last_name: {
      type: String,
      required: true,
      trim: true,
    },
    birthday: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      match: /.+\@.+\..+/,
      unique: true,
      trim: true,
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
        type: Schema.Types.ObjectId,
        ref: "users",
      },
    ],
    followed: [
      {
        type: Schema.Types.ObjectId,
        ref: "users",
      },
    ],
    bio: {
      gender: { type: String, trim: true },
      relationship_status: { type: String, trim: true },
      country: { type: String, trim: true },
      state: { type: String, trim: true },
      city: { type: String, trim: true },
      key: { type: String, trim: true },
    },
    refresh_token: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

User.virtual("posts", {
  ref: "posts",        // Matches mongoose.model("posts", Post)
  localField: "_id",   // User's _id
  foreignField: "user_id", // Field on Post that stores the User's _id
});

export default mongoose.model("users", User);