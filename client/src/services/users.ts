import { api } from "./apiConfig";
import jwtDecode from "jwt-decode";

interface Credentials {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  birthday: string;
}
interface LoginCredentials {
  email: string;
  password: string;
}
interface UserBio {
  relationship_status?: string;
  country?: string;
  state?: string;
  city?: string;
  key?: string;
}
interface Following {
  first_name: string;
  last_name: string;
  profile_pic: string;
  user_id: string;
}
interface Followed {
  first_name: string;
  last_name: string;
  profile_pic: string;
  user_id: string;
}
interface Email {
  email: string;
}
interface PasswordReset {
  password: string;
}

export const signUp = async (credentials: Credentials) => {
  try {
    const resp = await api.post("/sign-up", credentials);
    const { accessToken } = resp.data;

    localStorage.setItem("accessToken", accessToken);
    const user = jwtDecode(accessToken);
    return user;
  } catch (error) {
    throw error;
  }
};

export const signIn = async (loginCredentials: LoginCredentials) => {
  try {
    const resp = await api.post("/sign-in", loginCredentials);
    const { accessToken } = resp.data;

    localStorage.setItem("accessToken", accessToken);
    const user = jwtDecode(accessToken);
    return user;
  } catch (error: unknown) {
    throw error;
  }
};


export const logoutUser = async () => {
  try {
    const responce = await api.post("/logout");
    localStorage.removeItem("accessToken");
    return responce.data;
  } catch (error) {
    throw error;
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

export const getUser = async (id: string) => {
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getSearchUsers = async (first: string, last: string, id: string) => {
  try {
    const response = await api.get(`/search/${first}/${last}/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getSearchBarUsers = async (first: string, last: string) => {
  try {
    let url = `/search-bar/${encodeURIComponent(first)}`;
    if (last) {
      url += `/${encodeURIComponent(last)}`;
    }

    const response = await api.get(url);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getFriendsPosts = async (id: string) => {
  try {
    const response = await api.get(`/friends-posts/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getUserSuggestions = async (id: string) => {
  try {
    const response = await api.get(`/suggestions/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getUserFriends = async (id: string) => {
  try {
    const response = await api.get(`/friends/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getFriend = async (userId: string, friendId: string) => {
  try {
    const response = await api.get(`/friends/${userId}/${friendId}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const editUser = async (id: string, body: UserBio) => {
  try {
    const response = await api.patch(`/users/${id}`, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};


export const updateFollowing = async (id: string, following: Following) => {
  try {
    const responce = await api.put(`/users/following/${id}`, following);
    return responce.data;
  } catch (error) {
    throw error
  }
};

export const updateFollowed = async (id: string, followed: Followed) => {
  try {
    const responce = await api.put(`/users/followed/${id}`, followed);
    return responce.data;
  } catch (error) {
    throw error
  }
};

export const createLink = async (email: Email) => {
  try {
    const resp = await api.post('/email-link', email)
    return resp.data
  } catch (error) {
    throw error
  }
}

export const updatePassword = async (userId: string, password: PasswordReset) => {
  try {
    const resp = await api.put(`/reset-password/${userId}`, password)
    return resp.data
  } catch (error) {
    throw error
  }
}

export const verifyLink = async (userId: string, token: string) => {
  try {
    const resp = await api.get(`/auth-link/${userId}/${token}`)
    return resp.data
  } catch (error) {
    throw error
  }
}

export const verifyUser = async () => {
  try {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      const res = await api.get("/verify");
      return res.data;
    }
    return null;
  } catch (error) {
    throw error;
  }
};
