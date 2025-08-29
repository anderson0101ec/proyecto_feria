import express from "express";
import cors from "cors";
import ventasRoutes from "./routes/ventas.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", ventasRoutes);

export default app;
