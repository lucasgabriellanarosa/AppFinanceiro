import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createAccount, deleteAccount, editAccount, getUserAccounts } from "../controllers/accountsController.js";

const accountsRouter = Router();

accountsRouter.get("/", authMiddleware, getUserAccounts);
accountsRouter.post("/create", authMiddleware, createAccount);
accountsRouter.put("/edit/:id", authMiddleware, editAccount);
accountsRouter.post("/delete/:id", authMiddleware, deleteAccount);


export default accountsRouter;