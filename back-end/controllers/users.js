import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import User from "../models/user.js";
import Post from "../models/post.js";
import { SALT_ROUNDS, TOKEN_KEY } from "../config.js";

// for JWT expiration
const today = new Date();
const exp = new Date(today);
exp.setDate(today.getDate() + 30);

export const signUp = async (req, res) => {
	try {
		const { username, email, password, first_name, last_name, birthday } =
			req.body;
		const password_digest = await bcrypt.hash(password, SALT_ROUNDS);
		const user = new User({
			username,
			email,
			password_digest,
			first_name,
			last_name,
			birthday,
		});

		await user.save();

		const payload = {
			id: user._id,
			username: user.username,
			email: user.email,
			roles: user.roles,
			exp: parseInt(exp.getTime() / 1000),
		};

		const token = jwt.sign(payload, TOKEN_KEY);
		res.status(201).json({ token });
	} catch (error) {
		console.log(error.message);
		res.status(400).json({ error: error.message });
	}
};

export const signIn = async (req, res) => {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ email: email }).select(
			"username email roles password_digest first_name last_name birthday posts"
		);
		if (await bcrypt.compare(password, user.password_digest)) {
			const payload = {
				id: user._id,
				first_name: user.first_name,
				last_name: user.last_name,
				birthday: user.birthday,
				username: user.username,
				email: user.email,
				roles: user.roles,
				posts: user.posts,
				exp: parseInt(exp.getTime() / 1000),
			};

			const token = jwt.sign(payload, TOKEN_KEY);
			res.status(201).json({ token });
		} else {
			res.status(401).send("Invalid Credentials");
		}
	} catch (error) {
		console.log(error.message);
		res.status(500).json({ error: error.message });
	}
};

export const verify = async (req, res) => {
	try {
		const token = req.headers.authorization.split(" ")[1];
		const payload = jwt.verify(token, TOKEN_KEY);
		if (payload) {
			res.json(payload);
		}
	} catch (error) {
		console.log(error.message);
		res.status(401).send("Not Authorized");
	}
};

export const getUsers = async (req, res) => {
	try {
		const users = await User.find().populate("posts");
		res.json(users);
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: error.message });
	}
};

export const getUser = async (req, res) => {
	try {
		const user = await User.findById(req.params.id).populate("posts");
		res.json(user);
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: error.message });
	}
};

export const getUserPosts = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		const userPosts = await Post.find({ userId: user._id }).populate({
			path: "userId",
			populate: { path: "posts" },
		});
		res.json(userPosts);
	} catch (error) {
		console.log(error.message);
		res.status(500).json({ error: error.message });
	}
};

export const getUserPost = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		console.log(user);
		const userPost = await Post.findById(req.params.postId);
		console.log(userPost);
		if (userPost.userId.equals(user._id)) {
			return res.json(userPost);
		}
		throw new Error(`Post ${userPost._id} does not belong to user ${user._id}`);
	} catch (error) {
		console.log(error.message);
		res.status(500).json({ error: error.message });
	}
};

export const createUserPost = async (req, res) => {
	try {
		if (await User.findById(req.params.id)) {
			const userPost = new Post(req.body);
			await userPost.save();
			res.status(201).json(userPost);
		} else {
			throw new Error(`User ${req.body.userId} does not exist!`);
		}
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: error.message });
	}
};

export const updateUserPost = async (req, res) => {
	try {
		if (await User.findById(req.params.id)) {
			const post = await Post.findByIdAndUpdate(req.params.postId, req.body, {
				new: true,
			});
			res.status(200).json(post);
		} else {
			throw new Error(`User ${req.params.id} does not exist!`);
		}
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: error.message });
	}
};

export const updateUser = async (req, res) => {
	try {
		if (await User.findById(req.params.id)) {
			const post = await User.findByIdAndUpdate(req.params.id, req.body, {
				new: true,
			});
			res.status(200).json(post);
		} else {
			throw new Error(`User ${req.params.id} does not exist!`);
		}
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: error.message });
	}
};

export const deleteUserPost = async (req, res) => {
	try {
		// const user = await User.findById(req.params.id);
		// if (user.roles.includes("admin")) {
		// 	// do something
		// }
		if (await User.findById(req.params.id)) {
			const deleted = await Post.findByIdAndDelete(req.params.postId);
			if (deleted) {
				return res.status(200).send("Post deleted");
			}
			throw new Error(`Post ${req.params.postId} not found`);
		}
		throw new Error(`User ${req.params.id} does not exist!`);
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: error.message });
	}
};

// user bio controllers

export const getUserBio = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		const bio = user.bio;
		res.json(bio);
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: error.message });
	}
};

export const updateUserBio = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);

		const updatedUser = {
			...user,
			...{
				bio: req.body,
			},
		};
		const bio = await User.findByIdAndUpdate(req.params.id, updatedUser, {
			new: true,
		});
		res.status(200).json(bio);
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: error.message });
	}
};
