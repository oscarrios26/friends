import api from "./apiConfig";

export const createPost = async (post) => {
	try {
		const response = await api.post(`/posts`, post);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const getPosts = async (userId) => {
	try {
		const response = await api.get(`/posts/user/${userId}`);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const getPost = async (id) => {
	try {
		const response = await api.get(`/posts/${id}`);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const deletePost = async (id) => {
	try {
		const response = await api.delete(`/posts/${id}`);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const editPost = async (id, newPost) => {
	try {
		const response = await api.put(`/posts/${id}`, newPost);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const editLikes = async (id, newPost) => {
	try {
		const response = await api.put(`/posts/likes/${id}`, newPost);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const getAllPosts = async () => {
	try {
		const response = await api.get(`/posts`);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const getUserPosts = async (userId) => {
	try {
		const response = await api.get(`/posts/user/${userId}`);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const createComment = async (post) => {
	try {
		const response = await api.post(`/comments`, post);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const getComments = async (postId) => {
	try {
		const response = await api.get(`/posts/comments/${postId}`);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const getComment = async (id) => {
	try {
		const response = await api.get(`/comments/${id}`);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};

export const getPhotos = async (id) => {
	try {
		const response = await api.get(`/photos/${id}`);
		return response.data;
	} catch (error) {
		  console.error("An error occurred:", error.message);
	}
};
