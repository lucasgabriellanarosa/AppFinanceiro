import express from "express";
import cors from "cors";
import { config } from "dotenv-safe";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

// Routes
import categoriesRouter from "./routes/categoriesRouter.js";
import authRouter from "./routes/authRouter.js";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// DOTENV
config()

app.use("/categories", categoriesRouter)
app.use("/auth", authRouter)

app.listen(process.env.PORT);
 