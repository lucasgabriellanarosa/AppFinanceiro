import { Router } from "express";
import { getAllCategories } from "../controllers/categoriesController.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const categoriesRouter = Router();

categoriesRouter.get("/", authMiddleware, getAllCategories);

export default categoriesRouter;