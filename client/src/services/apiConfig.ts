import axios, { type InternalAxiosRequestConfig } from 'axios';

const getToken = (): Promise<string> => {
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
  async function (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> {
    config.headers["Authorization"] = await getToken();
    return config;
  },
  function (error: unknown): Promise<unknown> {
    return Promise.reject(error);
  }
);

interface ErrorLogMessage {
  error_message: string;
  user_id: string;
}

const errorLog = async (message: ErrorLogMessage): Promise<ErrorLogMessage> => {
  try {
    const response = await api.post('/error-logs/', message);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export { api, errorLog };

