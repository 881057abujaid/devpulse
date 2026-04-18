import { useState } from "react";
import useProjects from "../hooks/useProjects";
import useAuth from "../hooks/useAuth";
import DashboardLayout from "../components/layout/DashboardLayout";
import toast from "react-hot-toast";
import { 
  Plus, 
  Search, 
  Users,
  ExternalLink,
  Briefcase,
  Layers,
  UserPlus,
  X,
  Mail,
  Edit2,
  Trash2
} from "lucide-react";
import { Link } from "react-router-dom";

const Projects = () => {
    const { user } = useAuth();
    const { projects, createProject, updateProject, deleteProject, addTeamMember, removeTeamMember, loading } = useProjects();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editProject, setEditProject] = useState(null);

    // Member Management State
    const [selectedProject, setSelectedProject] = useState(null);
    const [memberEmail, setMemberEmail] = useState("");

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!title.trim()) return toast.error("Title is required");
        
        const data = await createProject({ title, description });
        if (data?._id) {
            setTitle("");
            setDescription("");
            setIsFormVisible(false);
            toast.success("Project created successfully");
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!title.trim()) return toast.error("Title is required");
        
        const data = await updateProject(editProject._id, { title, description });
        if (data?._id) {
            setEditProject(null);
            setTitle("");
            setDescription("");
            toast.success("Project updated successfully");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure? This will delete all tickets in this project!")) {
            const res = await deleteProject(id);
            if (res.message) {
                toast.success("Project deleted");
            }
        }
    };

    const handleAddMember = async (e) => {
        e.preventDefault();
        if (!memberEmail.trim()) return toast.error("Email is required");
        
        const res = await addTeamMember(selectedProject._id, memberEmail);
        if (res?._id) {
            toast.success(`${memberEmail} added to team!`);
            setMemberEmail("");
            // Update the local selectedProject state to show new member
            setSelectedProject(res);
        } else {
            toast.error(res?.message || "Failed to add member");
        }
    };

    const handleRemoveMember = async (memberId) => {
        if (window.confirm("Remove this member from project?")) {
            const res = await removeTeamMember(selectedProject._id, memberId);
            if (res?._id) {
                toast.success("Member removed");
                setSelectedProject(res);
            }
        }
    };

    const openEdit = (project) => {
        setEditProject(project);
        setTitle(project.title);
        setDescription(project.description || "");
    };

    const filteredProjects = projects.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-text-primary">Projects</h1>
                        <p className="text-text-muted mt-1">Manage and track all your ongoing projects.</p>
                    </div>
                    <button 
                        onClick={() => {
                            setEditProject(null);
                            setTitle("");
                            setDescription("");
                            setIsFormVisible(true); // Always open when clicking "New Project"
                        }}

                        className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all shadow-md hover:shadow-lg flex items-center gap-2 w-fit"
                    >
                        <Plus className="w-5 h-5" />
                        New Project
                    </button>
                </div>

                {/* Create/Edit Project Card (Toggleable) */}
                {(isFormVisible || editProject) && (
                    <div className="bg-white p-6 rounded-2xl border border-primary/20 shadow-md animate-in fade-in slide-in-from-top-4 duration-300">
                        <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                            {editProject ? <Edit2 className="w-5 h-5 text-primary" /> : <Layers className="w-5 h-5 text-primary" />}
                            {editProject ? "Edit Project" : "Create New Project"}
                        </h2>
                        <form onSubmit={editProject ? handleUpdate : handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary uppercase">Project Title</label>
                                <input
                                    type="text"
                                    placeholder="Enter project name..."
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full p-3 rounded-xl bg-bg-secondary border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary uppercase">Description (Optional)</label>
                                <input
                                    type="text"
                                    placeholder="Project goals or brief description..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full p-3 rounded-xl bg-bg-secondary border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                />
                            </div>
                            <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                                <button 
                                    type="button"
                                    onClick={() => { setIsFormVisible(false); setEditProject(null); }}
                                    className="px-4 py-2 text-sm font-medium text-text-muted hover:text-text-primary transition-colors"
                                >
                                    Cancel
                                </button>
                                <button 
                                    disabled={loading}
                                    className="px-6 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-dark transition-all disabled:opacity-50"
                                >
                                    {loading ? "Processing..." : (editProject ? "Save Changes" : "Start Project")}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                        <input
                            type="text"
                            placeholder="Search projects by name or description..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all shadow-sm"
                        />
                    </div>
                </div>

                {/* Project Grid */}
                {loading && projects.length === 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map(n => (
                            <div key={n} className="h-48 bg-gray-100 animate-pulse rounded-2xl"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProjects.map(project => {
                            const isOwner = project.owner === user?._id || project.owner?._id === user?._id;
                            
                            return (
                                <div key={project._id} className="group bg-white rounded-2xl border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="p-3 bg-primary/10 text-primary rounded-xl">
                                                <Briefcase className="w-6 h-6" />
                                            </div>
                                            <div className="flex items-center gap-1">
                                                {isOwner && (
                                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button 
                                                            onClick={() => openEdit(project)}
                                                            className="p-2 text-text-muted hover:text-primary transition-colors hover:bg-primary/5 rounded-lg"
                                                            title="Edit Project"
                                                        >
                                                            <Edit2 className="w-4 h-4" />
                                                        </button>
                                                        <button 
                                                            onClick={() => handleDelete(project._id)}
                                                            className="p-2 text-text-muted hover:text-red-500 transition-colors hover:bg-red-50 rounded-lg"
                                                            title="Delete Project"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                )}
                                                <button 
                                                    onClick={() => setSelectedProject(project)}
                                                    className="p-2 text-text-muted hover:text-primary transition-colors hover:bg-primary/5 rounded-lg"
                                                    title="Manage Team"
                                                >
                                                    <UserPlus className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                        
                                        <h3 className="text-xl font-bold text-text-primary mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-text-muted text-sm line-clamp-2 mb-6 h-10">
                                            {project.description || "No description provided for this project."}
                                        </p>

                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between pt-2 border-t border-border">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex -space-x-2">
                                                        {project.teamMembers?.slice(0, 3).map((member) => (
                                                            <div key={member._id} className="w-8 h-8 rounded-full border-2 border-white bg-primary-lighter flex items-center justify-center text-[10px] font-bold text-primary" title={member.name}>

                                                                {member.name?.split(' ').map(n=>n[0]).join('')}
                                                            </div>
                                                        ))}
                                                        {(project.teamMembers?.length || 0) > 3 && (
                                                            <div className="w-8 h-8 rounded-full border-2 border-white bg-bg-secondary flex items-center justify-center text-[10px] font-bold text-text-muted">
                                                                +{(project.teamMembers?.length || 0) - 3}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <span className="text-xs text-text-muted font-medium">
                                                        {project.teamMembers?.length || 1} {project.teamMembers?.length === 1 ? 'member' : 'members'}
                                                    </span>
                                                </div>
                                                <Link 
                                                    to={`/tickets/${project._id}`}
                                                    className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors bg-primary/5 shadow-sm"
                                                    title="Go to Kanban Board"
                                                >
                                                    <ExternalLink className="w-5 h-5" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Empty State */}
                {!loading && filteredProjects.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-border">
                        <Briefcase className="w-16 h-16 text-text-muted mx-auto mb-4 opacity-20" />
                        <h3 className="text-xl font-bold text-text-primary">No projects found</h3>
                        <p className="text-text-muted mt-2">Start by creating your first project to track bugs.</p>
                        <button 
                            onClick={() => setIsFormVisible(true)}
                            className="mt-6 px-6 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all"
                        >
                            Create Project
                        </button>
                    </div>
                )}

                {/* Team Management Modal */}
                {selectedProject && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden">
                        <div className="absolute inset-0 bg-text-primary/40 backdrop-blur-sm" onClick={() => setSelectedProject(null)}></div>
                        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                            <div className="bg-gradient-to-r from-primary to-accent-green p-6 text-white flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/20 rounded-lg">
                                        <Users className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold leading-tight">Team Management</h2>
                                        <p className="text-xs text-white/80">{selectedProject.title}</p>
                                    </div>
                                </div>
                                <button onClick={() => setSelectedProject(null)} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="p-6 space-y-6 text-left">
                                <form onSubmit={handleAddMember} className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-text-secondary uppercase">Invite new member</label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                                            <input
                                                type="email"
                                                value={memberEmail}
                                                onChange={(e) => setMemberEmail(e.target.value)}
                                                className="w-full pl-10 pr-3 py-3 bg-bg-secondary rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                                placeholder="Enter user's email address..."
                                                autoFocus
                                            />
                                        </div>
                                    </div>
                                    <button 
                                        type="submit"
                                        disabled={loading}
                                        className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all shadow-md flex items-center justify-center gap-2"
                                    >
                                        {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : (
                                            <>
                                                <Plus className="w-4 h-4" />
                                                Add to Team
                                            </>
                                        )}
                                    </button>
                                </form>

                                <div className="space-y-3">
                                    <h3 className="text-xs font-bold text-text-secondary uppercase">Current Team ({selectedProject.teamMembers?.length})</h3>
                                    <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                        {selectedProject.teamMembers?.map(member => (
                                            <div key={member._id} className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary group/item">

                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-white text-primary flex items-center justify-center text-xs font-bold shadow-sm border border-border">
                                                        {member.name?.split(' ').map(n=>n[0]).join('')}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-text-primary">{member.name}</p>
                                                        <p className="text-[10px] text-text-muted">{member.email}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    {member._id === (selectedProject.owner?._id || selectedProject.owner) ? (
                                                        <span className="text-[10px] font-bold text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">Owner</span>
                                                    ) : (
                                                        (selectedProject.owner === user?._id || selectedProject.owner?._id === user?._id) && (
                                                            <button 
                                                                onClick={() => handleRemoveMember(member._id)}
                                                                className="opacity-0 group-hover/item:opacity-100 p-2 text-text-muted hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                                                title="Remove Member"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default Projects;