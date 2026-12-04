import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";

// Routes
import categoriesRouter from "./routes/categoriesRouter.js";
import authRouter from "./routes/authRouter.js";
import accountsRouter from "./routes/accountsRouter.js";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


app.use("/categories", categoriesRouter);
app.use("/auth", authRouter);
app.use("/accounts", accountsRouter)

app.listen(process.env.PORT);
 