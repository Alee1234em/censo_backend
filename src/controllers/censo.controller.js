// src/controllers/censo.controller.js
import {
    obtenerDepartamentos,
    obtenerDepartamentoPorId,
    obtenerPoblacion,
    obtenerAlfabetizacion,
    obtenerRangosEdad,
    insertarDepartamento
} from "../services/censo.service.js";

// GET /api/censo + filtros

export const getDepartamentos = async (req, res) => {
    try {
        const filtros = {
            nombre: req.query.nombre || null,
            minPoblacion: req.query.minPoblacion || null
        };

        const data = await obtenerDepartamentos(filtros);

        res.json({ status: "success", data });
    } catch (error) {
        console.error("Error al obtener departamentos:", error);
        res.status(500).json({ status: "error", message: "Error interno" });
    }
};

// GET /api/censo/departamento/:id
export const getDepartamento = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await obtenerDepartamentoPorId(id);

        if (!data) {
            return res.status(404).json({
                status: "error",
                message: "Departamento no encontrado"
            });
        }

        res.json({ status: "success", data });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ status: "error", message: "Error interno" });
    }
};

// GET /api/censo/poblacion
export const getPoblacion = async (req, res) => {
    try {
        const data = await obtenerPoblacion();
        res.json({ status: "success", data });
    } catch (error) {
        res.status(500).json({ status: "error", message: "Error interno" });
    }
};

// GET /api/censo/alfabetizacion
export const getAlfabetizacion = async (req, res) => {
    try {
        const data = await obtenerAlfabetizacion();
        res.json({ status: "success", data });
    } catch (error) {
        res.status(500).json({ status: "error", message: "Error interno" });
    }
};

// GET /api/censo/rangos-edad
export const getRangosEdad = async (req, res) => {
    try {
        const data = await obtenerRangosEdad();
        res.json({ status: "success", data });
    } catch (error) {
        res.status(500).json({ status: "error", message: "Error interno" });
    }
};
export const crearDepartamento = async (req, res) => {
    try {
        const { departamento, poblacion, hogares, promedioEdad, alfabetizacion } = req.body;

        // Validación básica
        if (!departamento || !poblacion || !hogares || !promedioEdad || !alfabetizacion) {
            return res.status(400).json({
                status: "error",
                message: "Todos los campos son obligatorios"
            });
        }

        const nuevo = await insertarDepartamento({
            nombre: departamento,
            poblacion,
            hogares,
            alfabetizacion,
            promedioEdad
        });

        res.json({ status: "success", data: nuevo });

    } catch (error) {
        console.error("🔥 ERROR AL INSERTAR:", error);
        res.status(500).json({ status: "error", message: "Error interno" });
    }
};
// PUT /api/censo/:id
export const actualizarDepartamentoController = async (req, res) => {
    try {
        const id = req.params.id;
        const { departamento, poblacion, hogares, promedioEdad, alfabetizacion } = req.body;

        if (!departamento || !poblacion || !hogares || !promedioEdad || !alfabetizacion) {
            return res.status(400).json({
                status: "error",
                message: "Todos los campos son obligatorios"
            });
        }

        const actualizado = await actualizarDepartamento(id, {
            nombre: departamento,
            poblacion,
            hogares,
            alfabetizacion,
            promedioEdad
        });

        if (!actualizado) {
            return res.status(404).json({ status: "error", message: "Departamento no encontrado" });
        }

        res.json({ status: "success", data: actualizado });

    } catch (error) {
        console.error("🔥 ERROR AL ACTUALIZAR:", error);
        res.status(500).json({ status: "error", message: "Error interno" });
    }
};

// DELETE /api/censo/:id
export const eliminarDepartamentoController = async (req, res) => {
    try {
        const id = req.params.id;
        const eliminado = await eliminarDepartamento(id);

        if (!eliminado) {
            return res.status(404).json({ status: "error", message: "Departamento no encontrado" });
        }

        res.json({ status: "success", data: eliminado });

    } catch (error) {
        console.error("🔥 ERROR AL ELIMINAR:", error);
        res.status(500).json({ status: "error", message: "Error interno" });
    }
};

