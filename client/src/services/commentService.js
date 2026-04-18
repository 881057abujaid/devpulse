import { getAuthHeader, API_URL } from "./api";

export const getCommentsAPI = async (ticketId) => {
    const res = await fetch(`${API_URL}/comments/${ticketId}`, {
        headers: getAuthHeader(),
    });
    return res.json();
};

export const addCommentAPI = async (data) => {
    const res = await fetch(`${API_URL}/comments`, {
        method: "POST",
        headers: {
            ...getAuthHeader(),
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
    return res.json();
};

export const updateCommentAPI = async (id, text) => {
    const res = await fetch(`${API_URL}/comments/${id}`, {
        method: "PUT",
        headers: {
            ...getAuthHeader(),
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
    });
    return res.json();
};

export const deleteCommentAPI = async (id) => {
    const res = await fetch(`${API_URL}/comments/${id}`, {
        method: "DELETE",
        headers: getAuthHeader(),
    });
    return res.json();
};
