import api from "./apiConfig";

export const createBio = async (bio) => {
	try {
		const response = await api.post(`/bio`, bio);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const getBio = async (userId) => {
	try {
		const response = await api.get(`/bio/user/${userId}`);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const updateBio = async (id, newPost) => {
	try {
		const response = await api.put(`/bio/${id}`, newPost);
		return response.data;
	} catch (error) {
		throw error;
	}
};

// export const getPost = async (id) => {
// 	try {
// 		const response = await api.get(`/posts/${id}`);
// 		return response.data;
// 	} catch (error) {
// 		throw error;
// 	}
// };

// export const deletePost = async (id) => {
// 	try {
// 		const response = await api.delete(`/posts/${id}`);
// 		return response.data;
// 	} catch (error) {
// 		throw error;
// 	}
// };

export const getBios = async () => {
	try {
		const response = await api.get(`/bio`);
		return response.data;
	} catch (error) {
		throw error;
	}
};
