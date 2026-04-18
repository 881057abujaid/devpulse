import express from "express";
import protect from "../middleware/authMiddleware.js";
import Notification from "../models/Notification.js";

const router = express.Router();

// Get user notifications
router.get("/", protect, async (req, res) =>{
    try {
        const notifications = await Notification.find({
            userId: req.user._id,
        })
        .sort({ createdAt: -1 });

        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Mark as read
router.put("/:id", protect, async (req, res) =>{
    try {
        const notification = await Notification.findByIdAndUpdate(
            req.params.id,
            { read: true },
            { returnDocument: "after" }
        );

        if(!notification){
            return res.status(404).json({ message: "Notification not found" });
        }

        res.json(notification);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete notification
router.delete("/:id", protect, async (req, res) =>{
    try {
        const notification = await Notification.findByIdAndDelete(req.params.id);
        
        if(!notification){
            return res.status(404).json({ message: "Notification not found" });
        }

        res.json({ message: "Notification deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;