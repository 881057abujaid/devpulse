import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
    createProject,
    getProjects,
    addMember,
    updateProject,
    deleteProject,
    removeMember
} from "../controllers/projectController.js";

const router = express.Router();

router.post("/", protect, createProject);
router.get("/", protect, getProjects);
router.put("/:id", protect, updateProject);
router.delete("/:id", protect, deleteProject);
router.post("/add-member", protect, addMember);
router.post("/remove-member", protect, removeMember);

export default router;