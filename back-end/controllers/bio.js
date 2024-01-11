import Bio from "../models/bio.js";
import User from "../models/user.js";

export const getBio = async (req, res) => {
	try {
		const { id } = req.params;
		const bio = await Bio.findById(id);
		if (bio) {
			return res.json(bio);
		}
		res.status(404).json({ message: "Bio not found!" });
	} catch (error) {
		console.log(error.message);
		res.status(500).json({ error: error.message });
	}
};

export const createBio = async (req, res) => {
	try {
		const bio = new Bio(req.body);
		await bio.save();
		res.status(201).json(bio);
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: error.message });
	}
};

export const updateBio = async (req, res) => {
	const { id } = req.params;
	const bio = await Bio.findByIdAndUpdate(id, req.body, { new: true });
	res.status(200).json(bio);
};

export const deleteBio = async (req, res) => {
	try {
		const { id } = req.params;
		const deleted = await Bio.findByIdAndDelete(id);
		if (deleted) {
			return res.status(200).send("Bio deleted");
		}
		throw new Error("Bio not found");
	} catch (error) {
		console.log(error.message);
		res.status(500).json({ error: error.message });
	}
};

export const getUser = async (req, res) => {
	try {
		const { userId } = req.params;
		const user = await User.find({ _id: userId }).exec();
		if (user) {
			return res.json(user);
		}
		res.status(404).json({ message: "User not found!" });
	} catch (error) {
		console.log(error.message);
		res.status(500).json({ error: error.message });
	}
};
