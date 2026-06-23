"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPhotos = exports.getComment = exports.getComments = exports.createComment = exports.getUserPosts = exports.getAllPosts = exports.editLikes = exports.editPost = exports.deletePost = exports.getPost = exports.getPosts = exports.createPost = void 0;
const apiConfig_1 = require("./apiConfig");
const createPost = async (post) => {
    try {
        const response = await apiConfig_1.api.post(`/posts`, post);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.createPost = createPost;
const getPosts = async (userId) => {
    try {
        const response = await apiConfig_1.api.get(`/posts/user/${userId}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getPosts = getPosts;
const getPost = async (id) => {
    try {
        const response = await apiConfig_1.api.get(`/posts/${id}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getPost = getPost;
const deletePost = async (id) => {
    try {
        const response = await apiConfig_1.api.delete(`/posts/${id}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.deletePost = deletePost;
const editPost = async (id, newPost) => {
    try {
        const response = await apiConfig_1.api.put(`/posts/${id}`, newPost);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.editPost = editPost;
const editLikes = async (id, newPost) => {
    try {
        const response = await apiConfig_1.api.put(`/posts/likes/${id}`, newPost);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.editLikes = editLikes;
const getAllPosts = async () => {
    try {
        const response = await apiConfig_1.api.get(`/posts`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getAllPosts = getAllPosts;
const getUserPosts = async (userId) => {
    try {
        const response = await apiConfig_1.api.get(`/posts/user/${userId}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getUserPosts = getUserPosts;
const createComment = async (post) => {
    try {
        const response = await apiConfig_1.api.post(`/comments`, post);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.createComment = createComment;
const getComments = async (postId) => {
    try {
        const response = await apiConfig_1.api.get(`/posts/comments/${postId}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getComments = getComments;
const getComment = async (id) => {
    try {
        const response = await apiConfig_1.api.get(`/comments/${id}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getComment = getComment;
const getPhotos = async (id) => {
    try {
        const response = await apiConfig_1.api.get(`/photos/${id}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getPhotos = getPhotos;
//# sourceMappingURL=posts.js.map