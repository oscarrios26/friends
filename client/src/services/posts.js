import api from "./apiConfig";

export const createPost = async (id, post) => {
	try {
		const response = await api.post(`/users/${id}/post`, post);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const getUserPosts = async (userId) => {
	try {
		const response = await api.get(`/users/${userId}/post`);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const deleteUserPost = async (userId, id) => {
	try {
		const response = await api.delete(`/users/${userId}/post/${id}`);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const putPost = async (userId, postId, newPost) => {
	try {
		const response = await api.put(`/users/${userId}/post/${postId}`, newPost);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const getPosts = async () => {
	try {
		const response = await api.get(`/posts`);
		return response.data;
	} catch (error) {
		throw error;
	}
};
