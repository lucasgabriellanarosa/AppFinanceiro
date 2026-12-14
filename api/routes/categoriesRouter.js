import { Router } from "express";
import { createCategorie, deleteCategorie, editCategorie, getAllCategories } from "../controllers/categoriesController.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { checkFinancialTypeMiddleware } from "../middlewares/checkFinancialType.middleware.js";

const categoriesRouter = Router();

categoriesRouter.get("/", authMiddleware, getAllCategories);
categoriesRouter.post("/create", authMiddleware, checkFinancialTypeMiddleware, createCategorie);
categoriesRouter.post("/edit/:id", authMiddleware, editCategorie);
categoriesRouter.post("/delete/:id", authMiddleware, deleteCategorie);

export default categoriesRouter;