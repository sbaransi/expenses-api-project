import express, { Request, Response, NextFunction } from "express";
import { getOrders } from "./orderHandler";
import { validateAutMiddleware } from "../../middleware/authorizations";

const router = express.Router();

// Protect the /orders route with authorization middleware
router.get(
  "/",
  validateAutMiddleware(["admin", "configurator", "owner", "viewer"]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orders = await getOrders();
      return res.json({ data: orders });
    } catch (error) {
      console.error("Orders Error:", error);
      return res.status(500).json({ message: "Orders Error" });
    }
  }
);

export default router;