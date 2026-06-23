"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorLog = exports.api = void 0;
const axios_1 = __importDefault(require("axios"));
const getToken = () => {
    return new Promise((resolve) => {
        resolve(`Bearer ${localStorage.getItem("token") || null}`);
    });
};
const api = axios_1.default.create({
    baseURL: process.env.NODE_ENV === "production"
        ? `${process.env.REACT_APP_API}`
        : "http://localhost:3000/api",
});
exports.api = api;
api.interceptors.request.use(async function (config) {
    config.headers["Authorization"] = await getToken();
    return config;
}, function (error) {
    return Promise.reject(error);
});
const errorLog = async (message) => {
    try {
        const response = await api.post('/error-logs/', message);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.errorLog = errorLog;
//# sourceMappingURL=apiConfig.js.map