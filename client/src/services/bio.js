import api from "./apiConfig";

export const getBio = async (userId) => {
	try {
		const response = await api.get(`/bio/user/${userId}/`);
		return response.data;
	} catch (error) {
		throw error;
	}
};
