import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_BACK_END_URL}/api`,
    withCredentials: true,
});


api.interceptors.request.use((config) => {
    const auth = JSON.parse(localStorage.getItem("auth"));

    if (auth?.jwtToken) {
        config.headers.Authorization = `Bearer ${auth.jwtToken}`;
    }

    return config;
});

export default api;
