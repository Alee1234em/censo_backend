// src/routes/censo.routes.js
import express from "express";
import {
    getDepartamentos,
    getDepartamento,
    getPoblacion,
    getAlfabetizacion,
    getRangosEdad,
    crearDepartamento,
    actualizarDepartamentoController,
    eliminarDepartamentoController
} from "../controllers/censo.controller.js";

const router = express.Router();

// Endpoints principales
router.get("/", getDepartamentos);
router.get("/departamento/:id", getDepartamento);
router.get("/poblacion", getPoblacion);
router.get("/alfabetizacion", getAlfabetizacion);
router.get("/rangos-edad", getRangosEdad);
router.post("/", crearDepartamento);
router.put("/:id", actualizarDepartamentoController);
router.delete("/:id", eliminarDepartamentoController);


export default router;
