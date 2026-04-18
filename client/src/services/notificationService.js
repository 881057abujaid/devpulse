import { getAuthHeader, API_URL } from "./api";

export const getNotificationsAPI = async () => {
    const res = await fetch(`${API_URL}/notifications`, {
        headers: getAuthHeader(),
    });
    return res.json();
};

export const markAsReadAPI = async (id) => {
    const res = await fetch(`${API_URL}/notifications/${id}`, {
        method: "PUT",
        headers: getAuthHeader(),
    });
    return res.json();
};

export const deleteNotificationAPI = async (id) => {
    const res = await fetch(`${API_URL}/notifications/${id}`, {
        method: "DELETE",
        headers: getAuthHeader(),
    });
    return res.json();
};
