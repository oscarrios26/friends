import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import { SALT_ROUNDS, TOKEN_KEY } from "../config.js";

const today = new Date();
const exp = new Date(today);
exp.setDate(today.getDate() + 30);


export const signUp = async (req, res) => {
	try {
		const { email, password, first_name, last_name, birthday } = req.body;
		const password_digest = await bcrypt.hash(password, SALT_ROUNDS);
		const user = new User({
			email,
			password_digest,
			first_name,
			last_name,
			birthday,
		});
 
		await user.save();

		const payload = {
			id: user._id,
			first_name: user.first_name,
			last_name: user.last_name,
			birthday: user.birthday,
			email: user.email,
			roles: user.roles,
			exp: parseInt(exp.getTime() / 1000),
		};

		const token = jwt.sign(payload, TOKEN_KEY);
		res.status(201).json({ token });
	} catch (error) {
		res.status(400).json({ error: error.message });
	}
};

export const signIn = async (req, res) => {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ email: email }).select(
			"username email roles password_digest first_name last_name birthday following bio"
		);
		if (await bcrypt.compare(password, user.password_digest)) {
			const payload = {
				id: user._id,
				first_name: user.first_name,
				last_name: user.last_name,
				birthday: user.birthday,
				email: user.email,
				roles: user.roles,
				following: user.following,
				bio: user.bio,
				exp: parseInt(exp.getTime() / 1000),
			};

			const token = jwt.sign(payload, TOKEN_KEY);
			res.status(200).json({ token });
		} else {
			res.status(401).send("Invalid Credentials");
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const verify = async (req, res) => {
	try {
		const token = req.headers.authorization.split(" ")[1];
		const payload = jwt.verify(token, TOKEN_KEY);
		if (payload) {
			const user = await User.findOne({ email: payload.email }).select(
				"username email roles password_digest first_name last_name birthday following bio"
			);
			const payload2 = {
				id: user._id,
				first_name: user.first_name,
				last_name: user.last_name,
				birthday: user.birthday,
				email: user.email,
				roles: user.roles,
				following: user.following,
				bio: user.bio,
				exp: parseInt(exp.getTime() / 1000),
			};
			res.status(200).json(payload2);
		}
	} catch (error) {
		res.status(401).send("Not Authorized");
	}
};

export const getUsers = async (req, res) => {
	try {
		const users = await User.find();
		res.status(200).json(users);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const getUser = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		res.status(200).json(user);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const updateBio = async (req, res) => {
	try {
		if (await User.findById(req.params.id)) {
			const user = await User.findByIdAndUpdate( req.params.id, {bio: req.body}, {
				new: true,
			});
			res.status(200).json(user);
		} else {
			throw new Error(`User ${req.params.id} does not exist!`);
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const updateFriends = async (req, res) => {
	try {
		if (await User.findById(req.params.id)) {
			const user = await User.findByIdAndUpdate( req.params.id, {following: req.body}, {
				new: true,
			});
			res.status(200).json(user);
		} else {
			throw new Error(`User ${req.params.id} does not exist!`);
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const deleteUser = async (req, res) => {
	try {
		const { id } = req.params;
		const deleted = await User.findByIdAndDelete(id);
		if (deleted) {
			return res.status(200).send("User deleted");
		}
		throw new Error("User not found");
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};


export const getUserSuggestions = async (req, res) => {
	try {
		const users = await User.aggregate([
  { $sample: { size: 20 } },
   { $project: { password_digest: 0 } }
])
		res.status(200).json(users);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const getUserFriends = async (req, res) => {
	try {
		const friends = await User.findById(req.params.id).select('following')
		res.status(200).json(friends);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const getUserFriend = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		if (user){
			const boolean = user.following.some(user => user.userId === req.params.userId)
			res.status(200).json(boolean);
		}else{
		res.status(200).json(false)
	}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};