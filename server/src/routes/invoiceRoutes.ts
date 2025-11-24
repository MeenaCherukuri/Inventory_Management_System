import express from "express";
import { createInvoice, getInvoices } from "../controllers/invoiceController";
import { verifyToken } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", verifyToken, getInvoices);
router.post("/", verifyToken, createInvoice);

export default router;
