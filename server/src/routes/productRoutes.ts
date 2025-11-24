import express from "express";
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";
import { verifyToken, verifyRole } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", verifyToken, getProducts);
router.post("/", verifyToken, verifyRole(["ADMIN"]), createProduct);
router.put("/:id", verifyToken, verifyRole(["ADMIN"]), updateProduct);
router.delete("/:id", verifyToken, verifyRole(["ADMIN"]), deleteProduct);

export default router;
