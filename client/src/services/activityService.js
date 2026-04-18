import { getAuthHeader } from "./api";
import { API_URL } from "./api";

export const getGlobalActivitiesAPI = async () => {
    const res = await fetch(`${API_URL}/activity`, {
        method: "GET",
        headers: getAuthHeader(),
    });
    return res.json();
};

export const getProjectActivitiesAPI = async (projectId) => {
    const res = await fetch(`${API_URL}/activity/project/${projectId}`, {
        method: "GET",
        headers: getAuthHeader(),
    });
    return res.json();
};
