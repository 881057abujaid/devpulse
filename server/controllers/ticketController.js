import Ticket from "../models/Ticket.js";
import Project from "../models/Project.js";
import Activity from "../models/Activity.js";
import Notification from "../models/Notification.js";

// Create Ticket
export const createTicket = async (req, res) => {
    try {
        const { title, description, priority, projectId, assignee } = req.body;
        const attachments = req.files ? req.files.map(file => file.path) : [];

        // Check project exists and user is member
        const project = await Project.findById(projectId);
        if(!project){
            return res.status(404).json({ message: "Project not found" });
        }

        if(!project.teamMembers.includes(req.user._id)){
            return res.status(403).json({ message: "Not authorized" });
        }

        const ticket = new Ticket({
            title,
            description,
            priority,
            projectId,
            assignee,
            attachments,
            createdBy: req.user._id,
        });

        await ticket.save();

        // Create activity log
        const activity = new Activity({
            userId: req.user._id,
            action: "created ticket",
            ticketId: ticket._id,
            projectId: ticket.projectId,
        });

        await activity.save();

        // Create notification for assignee
        if(assignee && assignee.toString() !== req.user._id.toString()){
            await Notification.create({
                userId: assignee,
                message: `You have been assigned a new ticket: ${title}`,
                ticketId: ticket._id,
            });
        }

        res.status(201).json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Tickets for a Project
export const getTickets = async (req, res) =>{
    try {
        const { projectId } = req.params;

        const { status, priority, assignee, search } = req.query;

        let query = { projectId };

        // Filter by status
        if(status){
            query.status = status;
        }

        // Filter by priority
        if(priority){
            query.priority = priority;
        }

        // Filter by assignee
        if(assignee){
            query.assignee = assignee;
        }

        // Search (title + description)
        if(search){
            query.$or = [
                { title: { $regex: search, $options: "i" }},
                { description: { $regex: search, $options: "i" }},
            ];
        }

        const tickets = await Ticket.find(query)
        .populate("assignee", "name email")
        .populate("createdBy", "name email")
        .sort({ createdAt: -1 });

        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Ticket
export const updateTicket = async (req,res) =>{
    try {
        const { ticketId } = req.params;

        const ticket = await Ticket.findById(ticketId);
        if(!ticket){
            return res.status(404).json({ message: "Ticket not found" });
        }

        // Authorization check: creator, assignee, or any project team member
        const project = await Project.findById(ticket.projectId);
        const isTeamMember = project?.teamMembers.some(memberId => memberId.toString() === req.user._id.toString());

        if(ticket.createdBy.toString() !== req.user._id.toString() &&
            ticket.assignee?.toString() !== req.user._id.toString() &&
            !isTeamMember
        ){
            return res.status(403).json({ message: "Not authorized to update this ticket" });
        }


        // Optional validate status transition
        const allowedStatus = ["todo", "in-progress", "done"];
        if(req.body.status && !allowedStatus.includes(req.body.status)){
            return res.status(400).json({ message: "Invalid status" });
        }

        const updatedTicket = await Ticket.findByIdAndUpdate(
            ticketId,
            req.body,
            { returnDocument: "after" }
        );

        // Create activity log
        const activity = new Activity({
            userId: req.user._id,
            action: "updated ticket",
            ticketId: ticket._id,
            projectId: ticket.projectId,
        });

        await activity.save();

        // Create notification for assignee if status changed
        if (ticket.assignee) {
            await Notification.create({
                userId: ticket.assignee,
                message: `Ticket "${ticket.title}" has been updated by ${req.user.name}`,
                ticketId: ticket._id,
            });
        }

        res.json(updatedTicket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Ticket
export const deleteTicket = async (req, res) =>{
    try {
        const { ticketId } = req.params;

        const ticket = await Ticket.findById(ticketId);
        if(!ticket){
            return res.status(404).json({ message: "Ticket not found" });
        }

        // Authorization check: creator OR project owner can delete
        const project = await Project.findById(ticket.projectId);
        if(ticket.createdBy.toString() !== req.user._id.toString() && 
           project?.owner.toString() !== req.user._id.toString()
        ){
            return res.status(403).json({ message: "Not authorized to delete this ticket" });
        }


        await Ticket.findByIdAndDelete(ticketId);

        // Create activity log
        const activity = new Activity({
            userId: req.user._id,
            action: "deleted ticket",
            ticketId: ticketId,
            projectId: ticket.projectId,
        });

        await activity.save();

        res.json({ message: "Ticket deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all tickets for user's projects (for dashboard stats)
export const getAllUserTickets = async (req, res) => {
    try {
        const projects = await Project.find({
            teamMembers: req.user._id
        });
        
        const projectIds = projects.map(p => p._id);
        
        const tickets = await Ticket.find({
            projectId: { $in: projectIds }
        })
        .populate("projectId", "title")
        .populate("assignee", "name")
        .sort({ createdAt: -1 });

        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};