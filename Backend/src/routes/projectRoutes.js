import { Router } from "express";
import { getProjects, getSkills } from "../controllers/projectController.js";

const router = Router();
router.get("/projects", getProjects);
router.get("/skills", getSkills);

export default router;
