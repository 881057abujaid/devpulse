import { useState, useEffect } from "react";
import { 
    getProjectAPI, 
    createProjectAPI, 
    addMemberAPI, 
    removeMemberAPI, 
    updateProjectAPI, 
    deleteProjectAPI 
} from "../services/projectService";

const useProjects = () =>{
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchProjects = async () =>{
        setLoading(true);
        const data = await getProjectAPI();
        setProjects(data);
        setLoading(false);
    };

    const createProject = async (formData) =>{
        setLoading(true);
        const data = await createProjectAPI(formData);
        if(data._id){
            setProjects((prev) => [data, ...prev]);
        }
        setLoading(false);
        return data;
    };

    const updateProject = async (projectId, formData) => {
        setLoading(true);
        const data = await updateProjectAPI(projectId, formData);
        if (data._id) {
            setProjects(prev => prev.map(p => p._id === projectId ? data : p));
        }
        setLoading(false);
        return data;
    };

    const deleteProject = async (projectId) => {
        setLoading(true);
        const res = await deleteProjectAPI(projectId);
        if (res.message) {
            setProjects(prev => prev.filter(p => p._id !== projectId));
        }
        setLoading(false);
        return res;
    };

    const addTeamMember = async (projectId, email) => {
        setLoading(true);
        const data = await addMemberAPI(projectId, email);
        if (data._id) {
            setProjects(prev => prev.map(p => p._id === projectId ? data : p));
        }
        setLoading(false);
        return data;
    };

    const removeTeamMember = async (projectId, memberId) => {
        setLoading(true);
        const data = await removeMemberAPI(projectId, memberId);
        if (data._id) {
            setProjects(prev => prev.map(p => p._id === projectId ? data : p));
        }
        setLoading(false);
        return data;
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    return { 
        projects, 
        loading, 
        refresh: fetchProjects, 
        createProject, 
        updateProject, 
        deleteProject, 
        addTeamMember, 
        removeTeamMember 
    };
};

export default useProjects;