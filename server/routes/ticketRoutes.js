import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
    createTicket,
    getTickets,
    getAllUserTickets,
    updateTicket,
    deleteTicket,
} from "../controllers/ticketController.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", protect, upload.array("attachments"), createTicket);
router.get("/all", protect, getAllUserTickets);
router.get("/:projectId", protect, getTickets);
router.put("/:ticketId", protect, updateTicket);
router.delete("/:ticketId", protect, deleteTicket);

export default router;