export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getAuthHeader = () => {
    const user = localStorage.getItem("user");
    if (!user) return {};
    const userData = JSON.parse(user);
    return userData?.token ? { Authorization: `Bearer ${userData.token}` } : {};
};