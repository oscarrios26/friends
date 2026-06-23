"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyUser = exports.verifyLink = exports.updatePassword = exports.createLink = exports.updateFollowed = exports.updateFollowing = exports.editUser = exports.getFriend = exports.getUserFriends = exports.getUserSuggestions = exports.getFriendsPosts = exports.getSearchBarUsers = exports.getSearchUsers = exports.getUser = exports.getUsers = exports.signIn = exports.signUp = void 0;
const apiConfig_1 = require("./apiConfig");
const jwt_decode_1 = __importDefault(require("jwt-decode"));
const signUp = async (credentials) => {
    try {
        const resp = await apiConfig_1.api.post("/sign-up", credentials);
        localStorage.setItem("token", resp.data.token);
        const user = (0, jwt_decode_1.default)(resp.data.token);
        return user;
    }
    catch (error) {
        throw error;
    }
};
exports.signUp = signUp;
const signIn = async (credentials) => {
    try {
        const resp = await apiConfig_1.api.post("/sign-in", credentials);
        localStorage.setItem("token", resp.data.token);
        const user = (0, jwt_decode_1.default)(resp.data.token);
        return user;
    }
    catch (error) {
        throw error;
    }
};
exports.signIn = signIn;
const getUsers = async () => {
    try {
        const responce = await apiConfig_1.api.get("/users");
        return responce.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getUsers = getUsers;
const getUser = async (id) => {
    try {
        const response = await apiConfig_1.api.get(`/users/${id}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getUser = getUser;
const getSearchUsers = async (first, last) => {
    try {
        const response = await apiConfig_1.api.get(`/search/${first}/${last}/`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getSearchUsers = getSearchUsers;
const getSearchBarUsers = async (first, last) => {
    try {
        const response = await apiConfig_1.api.get(`/search-bar/${first}/${last}/`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getSearchBarUsers = getSearchBarUsers;
const getFriendsPosts = async (id) => {
    try {
        const response = await apiConfig_1.api.get(`/friends-posts/${id}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getFriendsPosts = getFriendsPosts;
const getUserSuggestions = async (id) => {
    try {
        const response = await apiConfig_1.api.get(`/suggestions`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getUserSuggestions = getUserSuggestions;
const getUserFriends = async (id) => {
    try {
        const response = await apiConfig_1.api.get(`/friends/${id}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getUserFriends = getUserFriends;
const getFriend = async (userId, friendId) => {
    try {
        const response = await apiConfig_1.api.get(`/friends/${userId}/${friendId}`);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getFriend = getFriend;
const editUser = async (id, body) => {
    try {
        const responce = await apiConfig_1.api.put(`/users/${id}`, body);
        return responce.data;
    }
    catch (error) {
        throw error;
    }
};
exports.editUser = editUser;
const updateFollowing = async (id, body) => {
    try {
        const responce = await apiConfig_1.api.put(`/users/following/${id}`, body);
        return responce.data;
    }
    catch (error) {
        throw error;
    }
};
exports.updateFollowing = updateFollowing;
const updateFollowed = async (id, body) => {
    try {
        const responce = await apiConfig_1.api.put(`/users/followed/${id}`, body);
        return responce.data;
    }
    catch (error) {
        throw error;
    }
};
exports.updateFollowed = updateFollowed;
const createLink = async (body) => {
    try {
        const resp = await apiConfig_1.api.post('/email-link', body);
        return resp.data;
    }
    catch (error) {
        throw error;
    }
};
exports.createLink = createLink;
const updatePassword = async (userId, body) => {
    try {
        const resp = await apiConfig_1.api.put(`/reset-password/${userId}`, body);
        return resp.data;
    }
    catch (error) {
        throw error;
    }
};
exports.updatePassword = updatePassword;
const verifyLink = async (userId, token) => {
    try {
        const resp = await apiConfig_1.api.get(`/auth-link/${userId}/${token}`);
        return resp.data;
    }
    catch (error) {
        throw error;
    }
};
exports.verifyLink = verifyLink;
const verifyUser = async () => {
    try {
        const token = localStorage.getItem("token");
        if (token) {
            const res = await apiConfig_1.api.get("/verify");
            return res.data;
        }
    }
    catch (error) {
        throw error;
    }
};
exports.verifyUser = verifyUser;
//# sourceMappingURL=users.js.map