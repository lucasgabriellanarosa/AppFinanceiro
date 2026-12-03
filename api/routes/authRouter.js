import { Router } from "express";
import {
    RegisterNewUser,
    Logout,
    Login,
    GetUser,
} from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const authRouter = Router();

authRouter.get("/", authMiddleware, GetUser);
authRouter.post("/logout", authMiddleware, Logout);
authRouter.post("/register", RegisterNewUser);
authRouter.post("/login", Login);

export default authRouter;