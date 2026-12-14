import { Router } from "express";
import projectRoutes from "./projectRoutes.js";
import contactRoutes from "./contactRoutes.js";

const router = Router();
router.get("/health", (req, res) => res.json({ status: "ok", timestamp: new Date().toISOString() }));
router.use(projectRoutes);
router.use(contactRoutes);

export default router;
