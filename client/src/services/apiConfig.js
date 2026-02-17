import axios from "axios";

const getToken = () => {
  return new Promise((resolve) => {
    resolve(`Bearer ${localStorage.getItem("token") || null}`);
  });
};

const api = axios.create({
  baseURL:
    process.env.NODE_ENV === "production"
      ? `${process.env.REACT_APP_API}`
      : "http://localhost:3000/api",
});

api.interceptors.request.use(
  async function (config) {
    config.headers["Authorization"] = await getToken();
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

const errorLog = async (message) => {
  try {
    const response = await api.post('/error-logs/', message);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export { api, errorLog };

