import axios from "axios";
import { getAccessToken } from "@/app/actions/getAccessToken";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use(async (config) => {
    try {
        const token = await getAccessToken();
        config.headers.Authorization = `Bearer ${token}`;
    } catch {
        // If token retrieval fails (e.g. not logged in), let the request proceed
        // without auth — the backend will return 401 if it requires it.
    }
    return config;
});

export default api;
