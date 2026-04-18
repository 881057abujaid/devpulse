import { API_URL } from "./api";
import { getAuthHeader } from "./api";

export const loginAPI = async (data) =>{
    const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
            ...getAuthHeader(),
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
    return res.json();
};

export const updateProfileAPI = async (data) => {
    const res = await fetch(`${API_URL}/auth/profile`, {
        method: "PUT",
        headers: {
            ...getAuthHeader(),
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
    return res.json();
};

export const updatePasswordAPI = async (data) => {
    const res = await fetch(`${API_URL}/auth/password`, {
        method: "PUT",
        headers: {
            ...getAuthHeader(),
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
    return res.json();
};

export const registerAPI = async (data) =>{
    const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
            ...getAuthHeader(),
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
    return res.json();
};