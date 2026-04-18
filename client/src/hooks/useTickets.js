import { useState } from "react";
import {
    getTicketsAPI,
    createTicketAPI,
    updateTicketAPI,
    deleteTicketAPI
} from "../services/ticketService";
import toast from "react-hot-toast";

export const useTickets = () =>{
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchTickets = async (projectId, filters = {}) =>{
        setLoading(true);
        try{
            const query = new URLSearchParams(filters).toString();
            const data = await getTicketsAPI(projectId, query);
            setTickets(data.tickets || data);
        }catch(error){
            toast.error("Failed to fetch tickets");
        }finally{
            setLoading(false);
        }
    };

    const createTicket = async (formData) =>{
        setLoading(true);
        try{
            const data = await createTicketAPI(formData);

            if(data._id){
            setTickets((prev) => [data, ...prev]);
        }
    }catch(error){
        toast.error("Failed to create ticket");
    }finally{
        setLoading(false);
    }
    };

    const updateTicket = async (ticketId, updates) =>{
        setLoading(true);
        try{
            const updated = await updateTicketAPI(ticketId, updates);

            setTickets((prev) => prev.map((t) => (t._id === ticketId ? updated : t)))

        }catch(error){
            toast.error("Failed to update ticket");
        }finally{
            setLoading(false);
        }
    };

    const deleteTicket = async (ticketId) =>{
        setLoading(true);
        try{
            await deleteTicketAPI(ticketId);
            setTickets((prev) => prev.filter((t) => t._id !== ticketId));

        }catch(error){
            toast.error("Failed to delete ticket");
        }finally{
            setLoading(false);
        }
    };

    return {
        tickets,
        loading,
        fetchTickets,
        createTicket,
        updateTicket,
        deleteTicket,
        setTickets
    };
};