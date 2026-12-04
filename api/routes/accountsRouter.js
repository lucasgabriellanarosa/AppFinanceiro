import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createAccount, getUserAccounts } from "../controllers/accountsController.js";

const accountsRouter = Router();

accountsRouter.get("/", authMiddleware, getUserAccounts);
accountsRouter.post("/create", authMiddleware, createAccount);

export default accountsRouter;