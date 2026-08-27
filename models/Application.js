import pool from "../config/db.js";

export const createApplication = async (jobId, seekerId, coverLetter, linkedinUrl, phone, resumeFilename) => {
    try {
        const result = await pool.query(
            `INSERT INTO applications (job_id, seeker_id, cover_letter, linkedin_url, phone, resume_filename)
             VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [jobId, seekerId, coverLetter, linkedinUrl, phone, resumeFilename]
        );
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const getApplicationsBySeeker = async (seekerId) => {
    try {
        const result = await pool.query(
            `SELECT applications.*, job.title, job.company, job.location
             FROM applications
             JOIN job ON job.id = applications.job_id
             WHERE seeker_id = $1
             ORDER BY applications.created_at DESC`,
            [seekerId]
        );
        return result.rows;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const getApplicationsByJob = async (jobId, recruiterId) => {
    try {
        const result = await pool.query(
            `SELECT applications.*, users.first_name, users.last_name, users.email
             FROM applications
             JOIN job ON job.id = applications.job_id
             JOIN users ON users.id = applications.seeker_id
             WHERE applications.job_id = $1 AND job.recruiter_id = $2
             ORDER BY applications.created_at DESC`,
            [jobId, recruiterId]
        );
        return result.rows;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const hasAlreadyApplied = async (jobId, seekerId) => {
    try {
        const result = await pool.query(
            `SELECT id FROM applications WHERE job_id = $1 AND seeker_id = $2`,
            [jobId, seekerId]
        );
        return result.rows.length > 0;
    } catch (err) {
        console.error(err);
        throw err;
    }
};


export const updateApplicationStatus = async (applicationId, recruiterId, status) => {
    try {
        const result = await pool.query(
            `UPDATE applications
             SET status = $1
             FROM job
             WHERE applications.job_id = job.id
             AND applications.id = $2
             AND job.recruiter_id = $3
             RETURNING applications.*`,
            [status, applicationId, recruiterId]
        );
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw err;
    }
};