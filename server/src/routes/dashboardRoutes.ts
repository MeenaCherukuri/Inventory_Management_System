import express from "express";
import { getDashboardStats } from "../controllers/dashboardController";
import { verifyToken, verifyRole } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", verifyToken, verifyRole(["ADMIN"]), getDashboardStats);

export default router;
