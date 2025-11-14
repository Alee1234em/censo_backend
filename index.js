// index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import censoRoutes from "./src/routes/censo.routes.js";

dotenv.config();

const app = express();

// ------------------- MIDDLEWARES -------------------
// Permitir CORS
app.use(cors());

// Permitir JSON en body de POST/PUT
app.use(express.json());

// ------------------- RUTAS -------------------
app.get("/", (req, res) => {
    res.send("API Censo lista y funcionando");
});

// Todas las rutas de censo
app.use("/api/censo", censoRoutes);

// ------------------- SERVIDOR -------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
