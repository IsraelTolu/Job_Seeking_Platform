import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
    connectionString: process.env.LIVE_DATABASE_URL,
    ssl: { rejectUnauthorized: false },
});

async function run() {
    try {
        await pool.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`);

        await pool.query(`
            DO $$ BEGIN
                CREATE TYPE user_role AS ENUM ('seeker', 'recruiter', 'admin');
            EXCEPTION
                WHEN duplicate_object THEN null;
            END $$;
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                first_name VARCHAR(250) NOT NULL,
                last_name VARCHAR(250) NOT NULL,
                email VARCHAR(250) NOT NULL UNIQUE,
                password VARCHAR(500) NOT NULL,
                role user_role NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS job (
                id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                title VARCHAR(255) NOT NULL,
                description TEXT NOT NULL,
                location VARCHAR(255) NOT NULL,
                company VARCHAR(255) NOT NULL,
                recruiter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        await pool.query(`
            DO $$ BEGIN
                CREATE TYPE application_status AS ENUM ('applied', 'reviewed', 'accepted', 'rejected');
            EXCEPTION
                WHEN duplicate_object THEN null;
            END $$;
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS applications (
                id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                job_id UUID NOT NULL REFERENCES job(id) ON DELETE CASCADE,
                seeker_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                cover_letter TEXT,
                linkedin_url VARCHAR(500),
                phone VARCHAR(50),
                resume_filename VARCHAR(500),
                status application_status NOT NULL DEFAULT 'applied',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(job_id, seeker_id)
            );
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS saved_jobs (
                id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                job_id UUID NOT NULL REFERENCES job(id) ON DELETE CASCADE,
                seeker_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(job_id, seeker_id)
            );
        `);

        console.log("Live database schema created successfully");
        process.exit(0);
    } catch (err) {
        console.error("Setup failed:", err);
        process.exit(1);
    }
}

run();