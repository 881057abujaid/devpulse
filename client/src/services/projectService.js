import { getAuthHeader } from "./api";
import { API_URL } from "./api";

export const getProjectAPI = async () =>{
    const res = await fetch(`${API_URL}/projects`, {
        method: "GET",
        headers: getAuthHeader(),
    });
    return res.json();
};

export const createProjectAPI = async (data) =>{
    const res = await fetch(`${API_URL}/projects`, {
        method: "POST",
        headers: {
            ...getAuthHeader(),
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
    return res.json();
};

export const addMemberAPI = async (projectId, email) => {
    const res = await fetch(`${API_URL}/projects/add-member`, {
        method: "POST",
        headers: {
            ...getAuthHeader(),
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ projectId, email }),
    });
    return res.json();
};

export const removeMemberAPI = async (projectId, memberId) => {
	const res = await fetch(`${API_URL}/projects/remove-member`, {
			method: "POST",
			headers: {
					...getAuthHeader(),
					"Content-Type": "application/json",
			},
			body: JSON.stringify({ projectId, memberId }),
	});
	return res.json();
};

export const updateProjectAPI = async (id, data) => {
	const res = await fetch(`${API_URL}/projects/${id}`, {
			method: "PUT",
			headers: {
					...getAuthHeader(),
					"Content-Type": "application/json",
			},
			body: JSON.stringify(data),
	});
	return res.json();
};

export const deleteProjectAPI = async (id) => {
	const res = await fetch(`${API_URL}/projects/${id}`, {
			method: "DELETE",
			headers: getAuthHeader(),
	});
	return res.json();
};