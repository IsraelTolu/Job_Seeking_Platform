import { Pool } from 'pg';

const pool = process.env.DATABASE_URL
    ? new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false },
    })
    : new Pool({
        user: "postgres",
        host: "localhost",
        database: "JSP_DB",
        password: "Dieko23.",
        port: 5432,
    });

pool.connect()
    .then(() => console.log("Connected to the database"))
    .catch((err) => console.error("Database connection error:", err));

export default pool;