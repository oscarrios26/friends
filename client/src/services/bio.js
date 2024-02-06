import api from "./apiConfig";

export const getBio = async (userId) => {
	try {
		const response = await api.get(`/bio/user/${userId}/`);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const createBio = async (bio) => {
	try {
		const response = await api.post(`/bio`, bio);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const updateBio = async (id, bio) => {
	try {
		const response = await api.put(`/bio/${id}`, bio);
		return response.data;
	} catch (error) {
		throw error;
	}
};
