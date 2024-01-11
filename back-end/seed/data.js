import db from "../db/connection.js";
import User from "../models/user.js";
import Post from "../models/post.js";
import bcrypt from "bcrypt";

const insertData = async () => {
	// reset database

	await db.dropDatabase();
	const user1 = new User({
		first_name: "Oscar",
		last_name: "Rios",
		birthday: "03/28/1995",
		username: "oscarr817",
		email: "oscarr817@yahoo.com",
		posts: [],
		roles: ["admin"],
		password_digest: await bcrypt.hash("!a$ecureP@ssw0Rd55!", 11),
	});
	await user1.save();

	const posts = [
		{
			userId: user1,
			post_msg: "Hello there this is my first post lol.",
			date: "01/10/2024",
		},
		{
			userId: user1,
			post_msg: "Hello there this is my second post lol.",
			date: "01/09/2024",
		},
	];

	await Post.insertMany(posts);
	console.log("Created users & products!");

	user1.posts = await Post.find({ userId: user1 });
	await user1.save();
	// close database connection. done.
	db.close();
};

insertData();
