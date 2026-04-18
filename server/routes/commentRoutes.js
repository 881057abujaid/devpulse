import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
    addComment,
    getComments,
    updateComment,
    deleteComment
} from "../controllers/commentController.js";

const router = express.Router();

router.post("/", protect, addComment);
router.get("/:ticketId", protect, getComments);
router.put("/:id", protect, updateComment);
router.delete("/:id", protect, deleteComment);

export default router;