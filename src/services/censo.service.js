// src/services/censo.service.js
import pool from "../database/db.js";

// Obtener todos los departamentos
export const obtenerDepartamentos = async (filtros = {}) => {
    let query = `SELECT * FROM departamentos WHERE 1=1`;
    let values = [];

    if (filtros.nombre) {
        values.push(`%${filtros.nombre}%`);
        query += ` AND nombre ILIKE $${values.length}`;
    }

    if (filtros.minPoblacion) {
        values.push(filtros.minPoblacion);
        query += ` AND poblacion >= $${values.length}`;
    }

    query += ` ORDER BY id ASC`;

    const { rows } = await pool.query(query, values);
    return rows;
};

// Obtener un departamento por ID
export const obtenerDepartamentoPorId = async (id) => {
    const query = `SELECT * FROM departamentos WHERE id = $1`;
    const { rows } = await pool.query(query, [id]);
    return rows[0];
};

// Población total por departamento
export const obtenerPoblacion = async () => {
    const query = `
        SELECT nombre, poblacion 
        FROM departamentos
        ORDER BY poblacion DESC
    `;
    const { rows } = await pool.query(query);
    return rows;
};

// Porcentaje de alfabetización
export const obtenerAlfabetizacion = async () => {
    const query = `
        SELECT nombre, alfabetizacion 
        FROM departamentos
        ORDER BY alfabetizacion DESC
    `;
    const { rows } = await pool.query(query);
    return rows;
};

// Rangos de edad (si tu tabla lo tuviera)
export const obtenerRangosEdad = async () => {
    const query = `
        SELECT nombre, promedio_edad
        FROM departamentos
        ORDER BY promedio_edad DESC
    `;
    const { rows } = await pool.query(query);
    return rows;
};
export const insertarDepartamento = async ({ nombre, poblacion, hogares, alfabetizacion, promedioEdad }) => {
    const query = `
        INSERT INTO departamentos (nombre, poblacion, hogares, alfabetizacion, promedio_edad)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *;
    `;

    const values = [nombre, poblacion, hogares, alfabetizacion, promedioEdad];
    const { rows } = await pool.query(query, values);
    return rows[0];
};
// Actualizar departamento
export const actualizarDepartamento = async (id, { nombre, poblacion, hogares, alfabetizacion, promedioEdad }) => {
    const query = `
        UPDATE departamentos
        SET nombre = $1,
            poblacion = $2,
            hogares = $3,
            alfabetizacion = $4,
            promedio_edad = $5
        WHERE id = $6
        RETURNING *;
    `;
    const values = [nombre, poblacion, hogares, alfabetizacion, promedioEdad, id];
    const { rows } = await pool.query(query, values);
    return rows[0]; // null si no existe
};

// Eliminar departamento
export const eliminarDepartamento = async (id) => {
    const query = `DELETE FROM departamentos WHERE id = $1 RETURNING *;`;
    const { rows } = await pool.query(query, [id]);
    return rows[0]; // null si no existe
};

