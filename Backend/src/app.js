import express from "express";
import cors from "cors";
import helmet from "helmet";
import apiRoutes from "./routes/index.js";
import { env } from "./config/env.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.frontendUrl, methods: ["GET", "POST"] }));
app.use(express.json({ limit: "20kb" }));
app.use("/api", apiRoutes);
app.use(notFound);
app.use(errorHandler);
