import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { checkFinancialTypeMiddleware } from "../middlewares/checkFinancialType.middleware.js";
import { getAllTransactions } from "../controllers/transactionsController.js";
import { createCategorie } from "../controllers/categoriesController.js";

const transactionsRouter = Router();

transactionsRouter.get("/", authMiddleware, getAllTransactions);
transactionsRouter.post("/create", authMiddleware, createCategorie);
// transactionsRouter.post("/edit/:id", authMiddleware, editCategorie);
// transactionsRouter.post("/delete/:id", authMiddleware, deleteCategorie);

export default transactionsRouter;