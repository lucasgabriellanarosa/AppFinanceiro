import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { checkFinancialTypeMiddleware } from "../middlewares/checkFinancialType.middleware.js";
import { createTransaction, deleteTransaction, getAllTransactions } from "../controllers/transactionsController.js";

const transactionsRouter = Router();

transactionsRouter.get("/", authMiddleware, getAllTransactions);
transactionsRouter.post("/create", authMiddleware, checkFinancialTypeMiddleware, createTransaction);
// transactionsRouter.post("/edit/:id", authMiddleware, editTransaction);
transactionsRouter.post("/delete/:id", authMiddleware, deleteTransaction);

export default transactionsRouter;