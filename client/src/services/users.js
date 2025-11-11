import api from "./apiConfig";
import jwtDecode from "jwt-decode";

export const signUp = async (credentials) => {
  try {
    const resp = await api.post("/sign-up", credentials);
    localStorage.setItem("token", resp.data.token);
    const user = jwtDecode(resp.data.token);
    return user;
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};

export const signIn = async (credentials) => {
  try {
    const resp = await api.post("/sign-in", credentials);
    localStorage.setItem("token", resp.data.token);
    const user = jwtDecode(resp.data.token);
    return user;
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};

export const signOut = async () => {
  try {
    localStorage.removeItem("token");
    return true;
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};
export const getUsers = async () => {
  try {
    const responce = await api.get("/users");
    return responce.data;
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};

export const getUser = async (id) => {
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};

export const getUserSuggestions = async (id) => {
  try {
    const response = await api.get(`/suggestions`);
    return response.data;
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};

export const getUserFriends = async (id) => {
  try {
    const response = await api.get(`/friends/${id}`);
    return response.data;
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};

export const getFriend = async (userId, friendId) => {
  try {
    const response = await api.get(`/friends/${userId}/${friendId}`);
    return response.data;
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};

export const editUser = async (id, body) => {
  try {
    const responce = await api.put(`/users/${id}`, body);
    return responce.data;
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};

export const updateFriends = async (id, body) => {
  try {
    const responce = await api.put(`/users/friends/${id}`, body);
    return responce.data;
  } catch (error) {
    console.error("An error occurred:", error.message);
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
  const token = localStorage.getItem("token");
  if (token) {
    const res = await api.get("/verify");
    return res.data;
  }
  return false;
};
