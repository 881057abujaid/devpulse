import Comment from "../models/Comment.js";
import Activity from "../models/Activity.js";
import Ticket from "../models/Ticket.js";


// Add Comment
export const addComment = async (req, res) =>{
    try {
        const { ticketId, text } = req.body;

        const comment = await Comment.create({
            ticketId,
            userId: req.user._id,
            text,
        });

        res.status(201).json(comment);

        // Create activity log
        const ticket = await Ticket.findById(ticketId);
        await Activity.create({
            userId: req.user._id,
            action: "added comment",
            ticketId: comment.ticketId,
            projectId: ticket?.projectId
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Comments for a Ticket
export const getComments = async (req, res) =>{
    try {
        const { ticketId } = req.params;

        const comments = await Comment.find({ ticketId })
        .populate("userId", "name email")
        .sort({ createdAt: -1 });
        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Comment
export const updateComment = async (req, res) => {
    try {
        const { id } = req.params;
        const { text } = req.body;
        const comment = await Comment.findById(id);

        if (!comment) return res.status(404).json({ message: "Comment not found" });
        if (comment.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized to edit this comment" });
        }

        comment.text = text;
        await comment.save();
        res.json(comment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Comment
export const deleteComment = async (req, res) => {
    try {
        const { id } = req.params;
        const comment = await Comment.findById(id);

        if (!comment) return res.status(404).json({ message: "Comment not found" });
        if (comment.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized to delete this comment" });
        }

        await Comment.findByIdAndDelete(id);
        res.json({ message: "Comment deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};