import Bio from "../models/bio.js";

export const getBio = async (req, res) => {
	try {
		const { id } = req.params;
		const bio = await Bio.findById(id);
		if (bio) {
			return res.json(bio);
		}
		res.status(404).json({ message: "Bio not found!" });
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const createBio = async (req, res) => {
	try {
		const bio = new Bio(req.body);
		await bio.save();
		res.status(201).json(bio);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const updateBio = async (req, res) => {
	try {
		if (await Bio.findById(req.params.id)) {
			const bio = await Bio.findByIdAndUpdate(req.params.id, req.body, {
				new: true,
			});
			res.status(200).json(bio);
		} else {
			throw new Error(`Bio ${req.params.id} does not exist!`);
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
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
		res.status(500).json({ error: error.message });
	}
};

export const getUserBio = async (req, res) => {
	try {
		const { userId } = req.params;
		const bio = await Bio.find({
			userId: userId,
		});
		if (bio) {
			return res.json(bio);
		}
		res.status(404).json({ message: "Bio not found!" });
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};
