import axios, { type InternalAxiosRequestConfig, type AxiosResponse } from 'axios';

// const api = axios.create({
//   baseURL:
//     process.env.NODE_ENV === "production"
//       ? `${process.env.REACT_APP_API}`
//       : "http://localhost:3000/api",
//   withCredentials: true,
// });

// Temporarily hardcode it to isolate environment variable issues
const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

api.interceptors.request.use(
  function (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  function (error: unknown): Promise<unknown> {
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  function (response: AxiosResponse): AxiosResponse {
    return response;
  },
  async function (error: any): Promise<any> {
    const originalRequest = error.config;

    if (
      error.response &&
      error.response.status === 401 &&
      error.response.data?.code === "TOKEN_EXPIRED" &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const response = await api.post('/refresh', {}, { withCredentials: true });

        const { accessToken } = response.data;

        localStorage.setItem("accessToken", accessToken);

        originalRequest.headers["Authorization"] = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem("accessToken");
        window.location.href = "/";
        return Promise.reject(refreshError);
      }
    }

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

