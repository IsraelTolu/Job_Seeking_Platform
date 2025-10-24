import fs from 'fs';
import pool from './db.js';

async function initializeDatabase() {
    try {
        const schema = fs.readFileSync('models/JSP.sql', 'utf-8');

        await pool.query(schema);
        console.log("Database initialized with schema");
    }
    catch (err) {
        console.error("Error initializing database:", err);
    }
}

initializeDatabase();