import pool from "../config/db.js";

export const saveJob = async (jobId, seekerId) => {
    try {
        const result = await pool.query(
            `INSERT INTO saved_jobs (job_id, seeker_id) VALUES ($1, $2)
             ON CONFLICT (job_id, seeker_id) DO NOTHING RETURNING *`,
            [jobId, seekerId]
        );
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const unsaveJob = async (jobId, seekerId) => {
    try {
        const result = await pool.query(
            `DELETE FROM saved_jobs WHERE job_id = $1 AND seeker_id = $2 RETURNING *`,
            [jobId, seekerId]
        );
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const getSavedJobs = async (seekerId) => {
    try {
        const result = await pool.query(
            `SELECT job.*, saved_jobs.created_at as saved_at
             FROM saved_jobs
             JOIN job ON job.id = saved_jobs.job_id
             WHERE saved_jobs.seeker_id = $1
             ORDER BY saved_jobs.created_at DESC`,
            [seekerId]
        );
        return result.rows;
    } catch (err) {
        console.error(err);
        throw err;
    }
};