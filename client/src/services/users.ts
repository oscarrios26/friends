import { api } from "./apiConfig";
import jwtDecode from "jwt-decode";

export const signUp = async (credentials) => {
  try {
    const resp = await api.post("/sign-up", credentials);
    localStorage.setItem("token", resp.data.token);
    const user = jwtDecode(resp.data.token);
    return user;
  } catch (error) {
    throw error
  }
};

export const signIn = async (credentials) => {
  try {
    const resp = await api.post("/sign-in", credentials);
    localStorage.setItem("token", resp.data.token);
    const user = jwtDecode(resp.data.token);
    return user;
  } catch (error) {
    throw error
  }
};


export const getUsers = async () => {
  try {
    const responce = await api.get("/users");
    return responce.data;
  } catch (error) {
    throw error
  }
};

export const getUser = async (id) => {
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getSearchUsers = async (first, last) => {
  try {
    const response = await api.get(`/search/${first}/${last}/`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getSearchBarUsers = async (first, last) => {
  try {
    const response = await api.get(`/search-bar/${first}/${last}/`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getFriendsPosts = async (id) => {
  try {
    const response = await api.get(`/friends-posts/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getUserSuggestions = async (id) => {
  try {
    const response = await api.get(`/suggestions`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getUserFriends = async (id) => {
  try {
    const response = await api.get(`/friends/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getFriend = async (userId, friendId) => {
  try {
    const response = await api.get(`/friends/${userId}/${friendId}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const editUser = async (id, body) => {
  try {
    const responce = await api.put(`/users/${id}`, body);
    return responce.data;
  } catch (error) {
    throw error
  }
};

export const updateFollowing = async (id, body) => {
  try {
    const responce = await api.put(`/users/following/${id}`, body);
    return responce.data;
  } catch (error) {
    throw error
  }
};

export const updateFollowed = async (id, body) => {
  try {
    const responce = await api.put(`/users/followed/${id}`, body);
    return responce.data;
  } catch (error) {
    throw error
  }
};

export const createLink = async (body) => {
  try {
    const resp = await api.post('/email-link', body)
    return resp.data
  } catch (error) {
    throw error
  }
}

export const updatePassword = async (userId, body) => {
  try {
    const resp = await api.put(`/reset-password/${userId}`, body)
    return resp.data
  } catch (error) {
    throw error
  }
}

export const verifyLink = async (userId, token) => {
  try {
    const resp = await api.get(`/auth-link/${userId}/${token}`)
    return resp.data
  } catch (error) {
    throw error
  }
}

export const verifyUser = async () => {
  try {
    const token = localStorage.getItem("token");
    if (token) {
      const res = await api.get("/verify");
      return res.data;
    }
  } catch (error) {
    throw error
  }
};
