import { api } from "./apiConfig";

interface Post {
  post_msg: string;
  date: string;
  first_name: string;
  last_name: string;
  user_id: string;
  s3_img?: string;
  likes?: string[];
}
interface Comment {
  user_id: string;
  post_id: string;
  first_name: string;
  last_name: string;
  comment: string;
  date: string;
}
interface UpdatedPost {
  post_msg: string;
}

export const createPost = async (post: Post) => {
  try {
    const response = await api.post(`/posts/`, post);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getPosts = async (userId: string) => {
  try {
    const response = await api.get(`/posts/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getPost = async (id: string) => {
  try {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const deletePost = async (id: string) => {
  try {
    const response = await api.delete(`/posts-delete/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const editPost = async (id: string, newPost: UpdatedPost) => {
  try {
    const response = await api.put(`/posts/${id}`, newPost);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const triggerLike = async (id: string, newLike: string) => {
  try {
    const response = await api.post(`/posts/likes/${id}`, { user_id: newLike });
    return response.data;
  } catch (error) {
    throw error
  }
};

export const deleteLike = async (id: string) => {
  try {
    const response = await api.delete(`/posts/likes/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
}

export const getAllPosts = async () => {
  try {
    const response = await api.get(`/posts`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getUserPosts = async (userId: string) => {
  try {
    const response = await api.get(`/posts/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const createComment = async (comment: Comment) => {
  try {
    const response = await api.post(`/comments`, comment);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getComments = async (commentId: string) => {
  try {
    const response = await api.get(`/posts/comments/${commentId}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getComment = async (id: string) => {
  try {
    const response = await api.get(`/comments/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getPhotos = async (id: string) => {
  try {
    const response = await api.get(`/photos/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};
