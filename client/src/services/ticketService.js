import { getAuthHeader } from "./api";
import { API_URL } from "./api";

export const getTicketsAPI = async (projectId, query = "") =>{
    const res = await fetch(`${API_URL}/tickets/${projectId}?${query}`, {
        method: "GET",
        headers: getAuthHeader(),
    });
    return res.json();
};

export const getAllTicketsAPI = async () =>{
    const res = await fetch(`${API_URL}/tickets/all`, {
        method: "GET",
        headers: getAuthHeader(),
    });
    return res.json();
};

export const createTicketAPI = async (formData) =>{
    const res = await fetch(`${API_URL}/tickets`, {
        method: "POST",
        headers: getAuthHeader(), // Browser will set content-type for FormData
        body: formData,
    });
    return res.json();
};

export const updateTicketAPI = async (ticketId, data) =>{
    const isFormData = data instanceof FormData;
    const res = await fetch(`${API_URL}/tickets/${ticketId}`, {
        method: "PUT",
        headers: {
            ...getAuthHeader(),
            ...(isFormData ? {} : { "Content-Type": "application/json" }),
        },
        body: isFormData ? data : JSON.stringify(data),
    });
    return res.json();
};


export const deleteTicketAPI = async (ticketId) =>{
    const res = await fetch(`${API_URL}/tickets/${ticketId}`, {
        method: "DELETE",
        headers: getAuthHeader(),
    });
    return res.json();
};