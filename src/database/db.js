// src/database/db.js
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;
console.log(`Tipo de DB_PASS: ${typeof process.env.DB_PASS}`);
console.log(`Valor de DB_PASS: ${process.env.DB_PASS}`);



const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
});

export default pool;
