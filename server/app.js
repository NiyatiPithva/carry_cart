import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(express.urlencoded());
app.use(cookieParser());
app.use(cors());
app.use(express.static("public"));

import authRoutes from "./routes/auth.route.js";

app.use("/api/auth", authRoutes);
export {app};