import { api } from "./apiConfig";

export const createPost = async (post) => {
  try {
    const response = await api.post(`/posts`, post);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getPosts = async (userId) => {
  try {
    const response = await api.get(`/posts/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getPost = async (id) => {
  try {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const deletePost = async (id) => {
  try {
    const response = await api.delete(`/posts/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const editPost = async (id, newPost) => {
  try {
    const response = await api.put(`/posts/${id}`, newPost);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const editLikes = async (id, newPost) => {
  try {
    const response = await api.put(`/posts/likes/${id}`, newPost);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getAllPosts = async () => {
  try {
    const response = await api.get(`/posts`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getUserPosts = async (userId) => {
  try {
    const response = await api.get(`/posts/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const createComment = async (post) => {
  try {
    const response = await api.post(`/comments`, post);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getComments = async (postId) => {
  try {
    const response = await api.get(`/posts/comments/${postId}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getComment = async (id) => {
  try {
    const response = await api.get(`/comments/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getPhotos = async (id) => {
  try {
    const response = await api.get(`/photos/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};
