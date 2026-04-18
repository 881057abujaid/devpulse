import Project from "../models/Project.js";
import User from "../models/User.js";
import Ticket from "../models/Ticket.js";
import Activity from "../models/Activity.js";


// Create Project
export const createProject = async (req, res) =>{
    try {
        const { title, description } = req.body;

        const project = new Project({
            title,
            description,
            owner: req.user._id,
            teamMembers: [req.user._id],
        });

        await project.save();
        await project.populate("teamMembers", "name email");
        
        // Create activity log
        await Activity.create({
            userId: req.user._id,
            action: "created project",
            projectId: project._id,
        });
 
        res.status(201).json(project);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get User's Projects
export const getProjects = async (req, res) =>{
    try {
        const projects = await Project.find({
            teamMembers: req.user._id,
        })
        .populate("teamMembers", "name email");

        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add Members to Project
export const addMember = async (req, res) =>{
    try {
        const { projectId, email } = req.body;

        const user = await User.findOne({ email });
        if(!user){
            return res.status(404).json({ message: "User not found" });
        }

        const project = await Project.findById(projectId);
        if(!project){
            return res.status(404).json({ message: "Project not found" });
        }

        // Avoid duplicate members
        if(project.teamMembers.includes(user._id)){
            return res.status(400).json({ message: "User already in project" });
        }

        project.teamMembers.push(user._id);
        await project.save();
        await project.populate("teamMembers", "name email");

        res.json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Project
export const updateProject = async (req, res) => {
    try {
        const { title, description } = req.body;
        const project = await Project.findById(req.params.id);

        if (!project) return res.status(404).json({ message: "Project not found" });
        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Only owner can update project" });
        }

        project.title = title || project.title;
        project.description = description || project.description;
        await project.save();
        await project.populate("teamMembers", "name email");

        res.json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Project
export const deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) return res.status(404).json({ message: "Project not found" });
        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Only owner can delete project" });
        }

        await Project.findByIdAndDelete(req.params.id);
        await Ticket.deleteMany({ projectId: req.params.id });

        res.json({ message: "Project deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Remove Member from Project
export const removeMember = async (req, res) => {
    try {
        const { projectId, memberId } = req.body;
        const project = await Project.findById(projectId);

        if (!project) return res.status(404).json({ message: "Project not found" });
        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Only owner can remove members" });
        }

        if (memberId === project.owner.toString()) {
            return res.status(400).json({ message: "Owner cannot be removed from team" });
        }

        project.teamMembers = project.teamMembers.filter(m => m.toString() !== memberId);
        await project.save();
        await project.populate("teamMembers", "name email");

        res.json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};