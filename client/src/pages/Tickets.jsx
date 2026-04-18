import DashboardLayout from "../components/layout/DashboardLayout";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useTickets } from "../hooks/useTickets";
import useProjects from "../hooks/useProjects";
import useAuth from "../hooks/useAuth";

import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Filters from "../components/Filters";
import { 
    getCommentsAPI, 
    addCommentAPI, 
    updateCommentAPI, 
    deleteCommentAPI 
} from "../services/commentService";
import { 
  Plus, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Calendar,
  AlertCircle,
  Clock,
  CheckCircle2,
  X,
  ChevronRight,
  User,
  Layout,
  MessageSquare,
  Send,
  Paperclip,
  Download,
  FolderOpen as Folders
} from "lucide-react";
import { API_URL } from "../services/api";

import toast from "react-hot-toast";

const Tickets = () => {
    const { projectId } = useParams();
    const { user } = useAuth();
    const { projects, loading: projectsLoading } = useProjects();

    const { tickets, fetchTickets, updateTicket, deleteTicket, createTicket, loading, setTickets } = useTickets();
    
    // Determine which project to show
    const [activeProjectId, setActiveProjectId] = useState(projectId || "");

    // When projects load or URL param changes, update activeProjectId
    useEffect(() => {
        if (projectId) {
            setActiveProjectId(projectId);
        } else if (projects.length > 0) {
            setActiveProjectId(projects[0]._id);
        }
    }, [projectId, projects]);

    // Find current project info (for team members)
    const currentProject = projects.find(p => p._id === activeProjectId);
    const teamMembers = currentProject?.teamMembers || [];

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [createStatus, setCreateStatus] = useState("todo");
    
    const [editTicket, setEditTicket] = useState(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("medium");
    const [assignee, setAssignee] = useState("");
    const [selectedFiles, setSelectedFiles] = useState([]);


    const [filters, setFilters] = useState({
        search: "",
        status: "",
        priority: "",
    });

    // Detail Modal State
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");
    const [isCommentsLoading, setIsCommentsLoading] = useState(false);
    const [editingComment, setEditingComment] = useState(null);
    const [editCommentText, setEditCommentText] = useState("");

    useEffect(() => {
        if (activeProjectId) {
            const delay = setTimeout(() => {
                fetchTickets(activeProjectId, filters);
            }, 400);
            return () => clearTimeout(delay);
        }
    }, [filters.search]);

    useEffect(() => {
        if (activeProjectId) {
            fetchTickets(activeProjectId, filters);
        }
    }, [filters.status, filters.priority, activeProjectId]);

    // Handle no projects case
    if (!projectsLoading && projects.length === 0) {
        return (
            <DashboardLayout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
                    <div className="w-20 h-20 bg-bg-secondary rounded-3xl flex items-center justify-center text-primary border border-border">
                        <Folders className="w-10 h-10" />
                    </div>
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold text-text-primary">No Projects Found</h2>
                        <p className="text-text-muted max-w-md mx-auto">You need to create a project first before you can view or manage tickets.</p>
                    </div>
                    <Link 
                        to="/projects" 
                        className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-dark transition-all shadow-md flex items-center gap-2"
                    >
                        Go to Projects
                        <Plus className="w-4 h-4" />
                    </Link>
                </div>
            </DashboardLayout>
        );
    }

    const grouped = {
        todo: [],
        "in-progress": [],
        done: [],
    };

    tickets.forEach((ticket) => {
        if (grouped[ticket.status]) {
            grouped[ticket.status].push(ticket);
        }
    });

    const handleFilterChange = (key, value) => {
        const updated = { ...filters, [key]: value };
        setFilters(updated);
    };

    const handleDragEnd = async (result) => {
        if (!result.destination) return;

        const ticketId = result.draggableId;
        const newStatus = result.destination.droppableId;
        const oldStatus = result.source.droppableId;

        if (oldStatus === newStatus) return;

        // Optimistic Update: Immediately move the ticket in the UI
        const originalTickets = [...tickets];
        setTickets(prev => prev.map(t => t._id === ticketId ? { ...t, status: newStatus } : t));

        try {
            await updateTicket(ticketId, { status: newStatus });
            // No need to fetchTickets anymore as we updated locally
        } catch (error) {
            // Revert on failure
            setTickets(originalTickets);
            toast.error("Failed to move ticket. Please try again.");
        }
    };


    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this ticket?")) {
            await deleteTicket(id);
            toast.success("Ticket deleted");
            // fetchTickets(activeProjectId, filters); // Removed redundant re-fetch, useTickets handles local state
        }
    };


    const openCreate = (status) => {
        setCreateStatus(status);
        setTitle("");
        setDescription("");
        setPriority("medium");
        setAssignee("");
        setSelectedFiles([]);
        setIsCreateModalOpen(true);
    };


    const handleCreateTicket = async (e) => {
        e.preventDefault();
        if (!title.trim()) return toast.error("Title is required");
        
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("priority", priority);
        formData.append("status", createStatus);
        formData.append("projectId", activeProjectId);
        if (assignee) formData.append("assignee", assignee);
        
        selectedFiles.forEach(file => {
            formData.append("attachments", file);
        });

        await createTicket(formData);
        
        setIsCreateModalOpen(false);
        toast.success("Ticket created!");
        setSelectedFiles([]);
        // fetchTickets(activeProjectId, filters); // Removed redundant re-fetch
    };



    const openEdit = (ticket) => {
        setEditTicket(ticket);
        setTitle(ticket.title);
        setDescription(ticket.description);
        setPriority(ticket.priority || "medium");
        setAssignee(ticket.assignee?._id || ticket.assignee || "");
        setSelectedFiles([]);
    };


    const closeEdit = () => {
        setEditTicket(null);
        setTitle("");
        setDescription("");
        setAssignee("");
        setSelectedFiles([]);
    };


    const handleUpdate = async (e) => {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("priority", priority);
        if (assignee) formData.append("assignee", assignee);
        
        selectedFiles.forEach(file => {
            formData.append("attachments", file);
        });

        await updateTicket(editTicket._id, formData);
        
        // If the updated ticket is the one currently open in detail modal, refresh it

        if (selectedTicket?._id === editTicket._id) {
            // Need to get the latest ticket data from the response or refresh tickets
            const updatedTicket = tickets.find(t => t._id === editTicket._id);
            if (updatedTicket) setSelectedTicket(updatedTicket);
        }
        
        closeEdit();
        toast.success("Ticket updated");
    };


    const fetchComments = async (ticketId) => {
        setIsCommentsLoading(true);
        try {
            const data = await getCommentsAPI(ticketId);
            setComments(data || []);
        } catch (error) {
            console.error("Failed to fetch comments", error);
        } finally {
            setIsCommentsLoading(false);
        }
    };

    const handleOpenDetail = (ticket) => {
        setSelectedTicket(ticket);
        fetchComments(ticket._id);
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            const data = await addCommentAPI({
                ticketId: selectedTicket._id,
                text: newComment
            });
            
            if (data.message && !data._id) {
                throw new Error(data.message);
            }

            // Manually add for instant feedback with "You" profile
            const tempComment = { ...data, userId: { _id: user._id, name: user.name }, createdAt: new Date() };
            setComments(prev => [tempComment, ...prev]);
            setNewComment("");
            toast.success("Comment added");
            // Still fetch to get server-side population
            fetchComments(selectedTicket._id);
        } catch (error) {
            toast.error(error.message || "Failed to add comment");
        }

    };

    const handleUpdateComment = async (commentId) => {
        if (!editCommentText.trim()) return;
        try {
            const data = await updateCommentAPI(commentId, editCommentText);
            if (data._id) {
                setComments(prev => prev.map(c => c._id === commentId ? { ...c, text: editCommentText } : c));
                setEditingComment(null);
                toast.success("Comment updated");
            }
        } catch (error) {
            toast.error("Failed to update comment");
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (window.confirm("Delete this comment?")) {
            try {
                const res = await deleteCommentAPI(commentId);
                if (res.message) {
                    setComments(prev => prev.filter(c => c._id !== commentId));
                    toast.success("Comment deleted");
                }
            } catch (error) {
                toast.error("Failed to delete comment");
            }
        }
    };

    const getPriorityStyles = (p) => {
        switch (p) {
            case 'high': return 'bg-orange-100 text-orange-700 border-orange-200';
            case 'critical': return 'bg-red-100 text-red-700 border-red-200';
            case 'low': return 'bg-blue-100 text-blue-700 border-blue-200';
            default: return 'bg-green-100 text-green-700 border-green-200';
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-text-primary flex items-center gap-2">
                            Tickets
                            <ChevronRight className="w-5 h-5 text-text-muted" />
                            <span className="text-primary text-xl font-medium">
                                {currentProject?.title || "Kanban Board"}
                            </span>
                        </h1>
                    </div>
                </div>

                <Filters 
                    fetchTickets={fetchTickets} 
                    projectId={activeProjectId} 
                    filters={filters} 
                    handleFilterChange={handleFilterChange} 
                />

                <DragDropContext onDragEnd={handleDragEnd}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                        {Object.entries(grouped).map(([status, items]) => (
                            <Droppable key={status} droppableId={status}>
                                {(provided, snapshot) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.droppableProps}
                                        className={`rounded-2xl border border-border p-4 transition-colors min-h-[600px] ${
                                            snapshot.isDraggingOver ? 'bg-primary/5 border-primary/20' : 'bg-bg-secondary/50'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between mb-4 px-2">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${
                                                    status === 'todo' ? 'bg-orange-500' : 
                                                    status === 'in-progress' ? 'bg-primary' : 'bg-green-500'
                                                }`}></div>
                                                <h2 className="text-sm font-bold text-text-primary capitalize">
                                                    {status.replace('-', ' ')}
                                                </h2>
                                                <span className="text-xs font-medium text-text-muted bg-white px-2 py-0.5 rounded-full border border-border">
                                                    {items.length}
                                                </span>
                                            </div>
                                            <button 
                                                onClick={() => openCreate(status)}
                                                className="text-text-muted hover:text-primary transition-colors p-1 hover:bg-white rounded-lg"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="space-y-4">
                                            {items.map((ticket, index) => (
                                                <Draggable key={ticket._id} draggableId={ticket._id} index={index}>
                                                    {(provided, snapshot) => (
                                                        <div
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            {...provided.dragHandleProps}
                                                            className={`bg-white p-5 rounded-xl border border-border shadow-sm hover:shadow-md transition-all group cursor-pointer ${
                                                                snapshot.isDragging ? 'rotate-2 scale-105 shadow-xl border-primary ring-2 ring-primary/10' : ''
                                                            }`}
                                                            onClick={() => handleOpenDetail(ticket)}
                                                        >
                                                            <div className="flex justify-between items-start mb-3">
                                                                <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${getPriorityStyles(ticket.priority)}`}>
                                                                    {ticket.priority}
                                                                </span>
                                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={(e) => { e.stopPropagation(); openEdit(ticket); }} className="p-1 hover:bg-bg-secondary rounded text-text-muted hover:text-primary">
                                                                        <Edit2 className="w-3.5 h-3.5" />
                                                                    </button>
                                                                    <button onClick={(e) => { e.stopPropagation(); handleDelete(ticket._id); }} className="p-1 hover:bg-red-50 rounded text-text-muted hover:text-red-500">
                                                                        <Trash2 className="w-3.5 h-3.5" />
                                                                    </button>
                                                                </div>
                                                            </div>

                                                            <h3 className="text-sm font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                                                                {ticket.title}
                                                            </h3>
                                                            <p className="text-xs text-text-muted line-clamp-2 mb-4">
                                                                {ticket.description || "No description available."}
                                                            </p>

                                                            <div className="flex items-center justify-between pt-3 border-t border-border/50">
                                                                <div className="flex items-center gap-2">
                                                                    <div className="w-6 h-6 rounded-full bg-primary-lighter flex items-center justify-center text-[8px] font-bold text-primary border border-white">
                                                                        {ticket.assignee?.name?.split(' ').map(n=>n[0]).join('') || "?"}
                                                                    </div>
                                                                    <span className="text-[10px] text-text-muted font-medium truncate max-w-[80px]">
                                                                        {ticket.assignee?.name || "Unassigned"}
                                                                    </span>
                                                                </div>
                                                                <div className="flex items-center gap-1 text-[10px] text-text-muted">
                                                                    <Clock className="w-3 h-3" />
                                                                    <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </Draggable>
                                            ))}
                                            {provided.placeholder}
                                        </div>
                                    </div>
                                )}
                            </Droppable>
                        ))}
                    </div>
                </DragDropContext>

                {/* Create Modal */}
                {isCreateModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-text-primary/40 backdrop-blur-sm" onClick={() => setIsCreateModalOpen(false)}></div>
                        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                            <div className="bg-gradient-to-r from-primary to-accent-green p-6 text-white flex justify-between items-center">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <Plus className="w-5 h-5" />
                                    New Ticket
                                </h2>
                                <button onClick={() => setIsCreateModalOpen(false)} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleCreateTicket} className="p-6 space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-text-secondary uppercase">Title</label>
                                    <input
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full p-3 bg-bg-secondary rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        placeholder="What needs to be fixed?"
                                        autoFocus
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-text-secondary uppercase">Assignee</label>
                                    <select
                                        value={assignee}
                                        onChange={(e) => setAssignee(e.target.value)}
                                        className="w-full p-3 bg-bg-secondary rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer"
                                    >
                                        <option value="">Unassigned</option>
                                        {teamMembers.map(member => (
                                            <option key={member._id} value={member._id}>{member.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-text-secondary uppercase">Status</label>
                                        <div className="p-3 bg-bg-secondary rounded-xl border border-border text-sm text-text-primary capitalize font-medium">
                                            {createStatus.replace('-', ' ')}
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-text-secondary uppercase">Priority</label>
                                        <select
                                            value={priority}
                                            onChange={(e) => setPriority(e.target.value)}
                                            className="w-full p-3 bg-bg-secondary rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer capitalize"
                                        >
                                            <option value="low">Low</option>
                                            <option value="medium">Medium</option>
                                            <option value="high">High</option>
                                            <option value="critical">Critical</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-text-secondary uppercase">Description</label>
                                    <textarea
                                        value={description}
                                        rows={3}
                                        onChange={(e) => setDescription(e.target.value)}
                                        className="w-full p-3 bg-bg-secondary rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                                        placeholder="Provide more details..."
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-text-secondary uppercase">Attachments</label>
                                    <div className="relative group">
                                        <input
                                            type="file"
                                            multiple
                                            onChange={(e) => setSelectedFiles(Array.from(e.target.files))}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        />
                                        <div className="p-4 bg-bg-secondary rounded-xl border border-dashed border-border group-hover:border-primary transition-colors flex items-center justify-center gap-2 text-sm text-text-muted">
                                            <Paperclip className="w-4 h-4" />
                                            {selectedFiles.length > 0 ? (
                                                <span className="text-primary font-bold">{selectedFiles.length} files selected</span>
                                            ) : (
                                                <span>Click or drag to upload files</span>
                                            )}
                                        </div>
                                    </div>
                                </div>


                                <div className="flex gap-3 pt-4">
                                    <button 
                                        type="button"
                                        onClick={() => setIsCreateModalOpen(false)}
                                        className="flex-1 px-4 py-2.5 bg-bg-secondary text-text-primary rounded-xl font-bold hover:bg-border transition-colors text-sm"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit"
                                        disabled={loading}
                                        className="flex-1 px-4 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all shadow-md text-sm flex items-center justify-center"
                                    >
                                        {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : "Create Ticket"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Edit Modal */}
                {editTicket && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-text-primary/40 backdrop-blur-sm" onClick={closeEdit}></div>
                        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                            <div className="bg-gradient-to-r from-primary to-accent-green p-6 text-white flex justify-between items-center">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <Edit2 className="w-5 h-5" />
                                    Edit Ticket
                                </h2>
                                <button onClick={closeEdit} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleUpdate} className="p-6 space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-text-secondary uppercase">Title</label>
                                    <input
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full p-3 bg-bg-secondary rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        placeholder="Ticket title..."
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-text-secondary uppercase">Assignee</label>
                                    <select
                                        value={assignee}
                                        onChange={(e) => setAssignee(e.target.value)}
                                        className="w-full p-3 bg-bg-secondary rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer"
                                    >
                                        <option value="">Unassigned</option>
                                        {teamMembers.map(member => (
                                            <option key={member._id} value={member._id}>{member.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-text-secondary uppercase">Description</label>
                                    <textarea
                                        value={description}
                                        rows={3}
                                        onChange={(e) => setDescription(e.target.value)}
                                        className="w-full p-3 bg-bg-secondary rounded-xl border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                                        placeholder="Describe the issue..."
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-text-secondary uppercase">Priority</label>
                                    <div className="grid grid-cols-4 gap-2">
                                        {['low', 'medium', 'high', 'critical'].map((p) => (
                                            <button
                                                key={p}
                                                type="button"
                                                onClick={() => setPriority(p)}
                                                className={`py-2 rounded-lg text-xs font-bold capitalize border-2 transition-all ${
                                                    priority === p 
                                                    ? 'border-primary bg-primary/5 text-primary' 
                                                    : 'border-border bg-white text-text-muted hover:border-primary/30'
                                                }`}
                                            >
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-text-secondary uppercase">New Attachments</label>
                                    <div className="relative group">
                                        <input
                                            type="file"
                                            multiple
                                            onChange={(e) => setSelectedFiles(Array.from(e.target.files))}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        />
                                        <div className="p-4 bg-bg-secondary rounded-xl border border-dashed border-border group-hover:border-primary transition-colors flex items-center justify-center gap-2 text-sm text-text-muted">
                                            <Paperclip className="w-4 h-4" />
                                            {selectedFiles.length > 0 ? (
                                                <span className="text-primary font-bold">{selectedFiles.length} files selected</span>
                                            ) : (
                                                <span>Add more files...</span>
                                            )}
                                        </div>
                                    </div>
                                </div>



                                <div className="flex gap-3 pt-4">
                                    <button 
                                        type="button"
                                        onClick={closeEdit}
                                        className="flex-1 px-4 py-2.5 bg-bg-secondary text-text-primary rounded-xl font-bold hover:bg-border transition-colors text-sm"
                                    >
                                        Discard
                                    </button>
                                    <button 
                                        type="submit"
                                        disabled={loading}
                                        className="flex-1 px-4 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all shadow-md text-sm flex items-center justify-center"
                                    >
                                        {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : "Save Changes"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Ticket Detail Modal */}
                {selectedTicket && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-text-primary/40 backdrop-blur-sm" onClick={() => setSelectedTicket(null)}></div>
                        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
                            {/* Modal Header */}
                            <div className="p-6 border-b border-border flex justify-between items-start bg-bg-secondary/30">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${getPriorityStyles(selectedTicket.priority)}`}>
                                            {selectedTicket.priority}
                                        </span>
                                        <span className="text-xs text-text-muted font-medium flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {activeProjectId.slice(-6).toUpperCase()}-{selectedTicket._id.slice(-4).toUpperCase()}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-bold text-text-primary">{selectedTicket.title}</h2>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button 
                                        onClick={() => {
                                            openEdit(selectedTicket);
                                            // Keep the detail open or close it? Close it to focus on edit.
                                            setSelectedTicket(null);
                                        }}
                                        className="p-2 hover:bg-bg-secondary rounded-lg text-text-muted hover:text-primary transition-all"
                                    >
                                        <Edit2 className="w-5 h-5" />
                                    </button>
                                    <button 
                                        onClick={() => setSelectedTicket(null)}
                                        className="p-2 hover:bg-bg-secondary rounded-lg text-text-muted transition-all"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto overflow-x-hidden">
                                <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border">
                                    {/* Left Column - Details */}
                                    <div className="lg:col-span-2 p-6 space-y-8">
                                        {/* Description */}
                                        <section className="space-y-3">
                                            <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">Description</h3>
                                            <div className="p-4 bg-bg-secondary/50 rounded-xl text-sm text-text-secondary leading-relaxed border border-border/50">
                                                {selectedTicket.description || <span className="italic text-text-muted">No description provided.</span>}
                                            </div>
                                        </section>

                                        {/* Attachments Section */}
                                        {selectedTicket.attachments?.length > 0 && (
                                            <section className="space-y-3">
                                                <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider flex items-center gap-2">
                                                    <Paperclip className="w-4 h-4" />
                                                    Attachments ({selectedTicket.attachments.length})
                                                </h3>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    {selectedTicket.attachments.map((file, idx) => {
                                                        const fileName = file.split(/[\\/]/).pop();
                                                        const serverBase = API_URL.replace('/api', '');
                                                        const fileUrl = `${serverBase}/${file.replace(/\\/g, '/')}`;
                                                        
                                                        return (
                                                            <a 
                                                                key={idx}
                                                                href={fileUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="flex items-center justify-between p-3 bg-white border border-border rounded-xl hover:border-primary/30 hover:shadow-sm transition-all group/file"
                                                            >
                                                                <div className="flex items-center gap-2 overflow-hidden">
                                                                    <div className="p-2 bg-bg-secondary rounded-lg text-text-muted group-hover/file:text-primary transition-colors">
                                                                        <Paperclip className="w-4 h-4" />
                                                                    </div>
                                                                    <span className="text-xs font-medium text-text-primary truncate">{fileName}</span>
                                                                </div>
                                                                <Download className="w-4 h-4 text-text-muted group-hover/file:text-primary" />
                                                            </a>
                                                        );
                                                    })}
                                                </div>
                                            </section>
                                        )}


                                        {/* Comments Section */}
                                        <section className="space-y-4">
                                            <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider flex items-center gap-2">
                                                <MessageSquare className="w-4 h-4" />
                                                Comments ({comments.length})
                                            </h3>

                                            {/* Comment Form */}
                                            <form onSubmit={handleAddComment} className="relative group">
                                                <textarea 
                                                    value={newComment}
                                                    onChange={(e) => setNewComment(e.target.value)}
                                                    placeholder="Write a comment..."
                                                    rows={1}
                                                    className="w-full p-4 pr-12 bg-white border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none shadow-sm min-h-[56px] text-sm"
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' && !e.shiftKey) {
                                                            e.preventDefault();
                                                            handleAddComment(e);
                                                        }
                                                    }}
                                                />
                                                <button 
                                                    type="submit"
                                                    disabled={!newComment.trim()}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all disabled:opacity-30 disabled:hover:bg-primary shadow-sm"
                                                >
                                                    <Send className="w-4 h-4" />
                                                </button>
                                            </form>

                                            {/* Comments List */}
                                            <div className="space-y-4 pt-2">
                                                {isCommentsLoading ? (
                                                    <div className="flex justify-center py-8">
                                                        <div className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                                                    </div>
                                                ) : comments.length === 0 ? (
                                                    <p className="text-center py-8 text-xs text-text-muted italic bg-bg-secondary/20 rounded-xl border border-dashed border-border">No comments yet. Be the first to start the conversation!</p>
                                                ) : (
                                                    comments.map((comment) => (
                                                        <div key={comment._id} className="flex gap-4 group">
                                                            <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-[10px] font-bold text-primary border border-white shadow-sm">
                                                                {comment.userId?.name?.split(' ').map(n=>n[0]).join('') || "?"}
                                                            </div>
                                                            <div className="flex-1 space-y-1">
                                                                <div className="flex items-center justify-between">
                                                                    <div className="flex items-center gap-2">
                                                                        <span className="text-xs font-bold text-text-primary">{comment.userId?.name || "Deleted User"}</span>
                                                                        <span className="text-[10px] text-text-muted">
                                                                            {new Date(comment.createdAt).toLocaleDateString()}
                                                                        </span>
                                                                    </div>
                                                                    {comment.userId?._id === user?._id && !editingComment && (
                                                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                            <button 
                                                                                onClick={() => {
                                                                                    setEditingComment(comment._id);
                                                                                    setEditCommentText(comment.text);
                                                                                }}
                                                                                className="p-1 text-text-muted hover:text-primary transition-colors"
                                                                            >
                                                                                <Edit2 className="w-3 h-3" />
                                                                            </button>
                                                                            <button 
                                                                                onClick={() => handleDeleteComment(comment._id)}
                                                                                className="p-1 text-text-muted hover:text-red-500 transition-colors"
                                                                            >
                                                                                <Trash2 className="w-3 h-3" />
                                                                            </button>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                                
                                                                {editingComment === comment._id ? (
                                                                    <div className="space-y-2 mt-1">
                                                                        <textarea 
                                                                            value={editCommentText}
                                                                            onChange={(e) => setEditCommentText(e.target.value)}
                                                                            className="w-full p-2 text-sm bg-white border border-primary/30 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary shadow-inner"
                                                                            rows={2}
                                                                        />
                                                                        <div className="flex justify-end gap-2">
                                                                            <button 
                                                                                onClick={() => setEditingComment(null)}
                                                                                className="text-[10px] font-bold text-text-muted hover:text-text-primary uppercase tracking-wider"
                                                                            >
                                                                                Cancel
                                                                            </button>
                                                                            <button 
                                                                                onClick={() => handleUpdateComment(comment._id)}
                                                                                className="text-[10px] font-bold text-primary hover:text-primary-dark uppercase tracking-wider"
                                                                            >
                                                                                Save
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                ) : (
                                                                    <div className="text-sm text-text-secondary bg-white p-3 rounded-xl border border-border hover:shadow-sm transition-shadow">
                                                                        {comment.text}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    ))
                                                )}
                                            </div>
                                        </section>
                                    </div>

                                    {/* Right Column - Attributes */}
                                    <div className="p-6 bg-bg-secondary/20 space-y-6">
                                        <div className="space-y-4">
                                            <div className="space-y-1">
                                                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Status</span>
                                                <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-border shadow-sm">
                                                    <div className={`w-2 h-2 rounded-full ${
                                                        selectedTicket.status === 'todo' ? 'bg-orange-500' : 
                                                        selectedTicket.status === 'in-progress' ? 'bg-primary' : 'bg-green-500'
                                                    }`}></div>
                                                    <span className="text-sm font-medium text-text-primary capitalize">{selectedTicket.status.replace('-', ' ')}</span>
                                                </div>
                                            </div>

                                            <div className="space-y-1">
                                                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Assignee</span>
                                                <div className="flex items-center gap-3 px-3 py-2 bg-white rounded-lg border border-border shadow-sm">
                                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                                                        {selectedTicket.assignee?.name?.split(' ').map(n=>n[0]).join('') || "?"}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-bold text-text-primary truncate">{selectedTicket.assignee?.name || "Unassigned"}</p>
                                                        <p className="text-[10px] text-text-muted truncate">{selectedTicket.assignee?.email || "No assignee chosen"}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-1">
                                                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Created By</span>
                                                <div className="flex items-center gap-2">
                                                    <User className="w-3.5 h-3.5 text-text-muted" />
                                                    <span className="text-xs font-medium text-text-secondary">{selectedTicket.createdBy?.name || "System"}</span>
                                                </div>
                                            </div>

                                            <div className="space-y-1">
                                                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Project</span>
                                                <div className="flex items-center gap-2">
                                                    <Layout className="w-3.5 h-3.5 text-text-muted" />
                                                    <span className="text-xs font-medium text-text-secondary">{currentProject?.title || "Board"}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="pt-6 border-t border-border space-y-2">
                                            <button 
                                                onClick={() => {
                                                    if (window.confirm("Are you sure you want to delete this ticket?")) {
                                                        handleDelete(selectedTicket._id);
                                                        setSelectedTicket(null);
                                                    }
                                                }}
                                                className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50 rounded-lg border border-transparent hover:border-red-100 transition-all"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                                Delete Ticket
                                            </button>
                                        </div>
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

export default Tickets;
