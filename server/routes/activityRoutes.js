import express from "express";
import protect from "../middleware/authMiddleware.js";
import Activity from "../models/Activity.js";
import Project from "../models/Project.js";

const router = express.Router();

// Get activities for a Project
router.get("/project/:projectId", protect, async (req, res) =>{
    try {
        const activities = await Activity.find({
            projectId: req.params.projectId,
        })
        .populate("userId", "name email")
        .sort({ createdAt: -1 });

        res.json(activities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get global activities for the current user's projects
router.get("/", protect, async (req, res) => {
    try {
        // First find all projects the user is part of
        const projects = await Project.find({
            teamMembers: req.user._id
        });
        
        const projectIds = projects.map(p => p._id);
        
        const activities = await Activity.find({
            projectId: { $in: projectIds }
        })
        .populate("userId", "name email")
        .populate("projectId", "title")
        .sort({ createdAt: -1 })
        .limit(20);

        res.json(activities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;