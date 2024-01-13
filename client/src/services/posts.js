import api from "./apiConfig";

export const createPost = async (post) => {
	try {
		const response = await api.post(`/posts`, post);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const getPost = async (userId) => {
	try {
		const response = await api.get(`/posts/${userId}`);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const deleteUserPost = async (id) => {
	try {
		const response = await api.delete(`/posts/${id}`);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const putPost = async (id, newPost) => {
	try {
		const response = await api.put(`/posts/${id}`, newPost);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const getUserPosts = async (userId) => {
	try {
		const response = await api.get(`/posts/user/${userId}`);
		return response.data;
	} catch (error) {
		throw error;
	}
};
