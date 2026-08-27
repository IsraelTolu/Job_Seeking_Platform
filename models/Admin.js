import pool from "../config/db.js";

export const getAllUsers = async () => {
    try {
        const result = await pool.query(
            "SELECT id, first_name, last_name, email, role, created_at FROM users ORDER BY created_at DESC"
        );
        return result.rows;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const getAllJobsAdmin = async () => {
    try {
        const result = await pool.query(
            `SELECT job.*, users.first_name as recruiter_first_name, users.last_name as recruiter_last_name
             FROM job
             JOIN users ON users.id = job.recruiter_id
             ORDER BY job.created_at DESC`
        );
        return result.rows;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const deleteUserById = async (userId) => {
    try {
        const result = await pool.query("DELETE FROM users WHERE id = $1 RETURNING *", [userId]);
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const deleteJobById = async (jobId) => {
    try {
        const result = await pool.query("DELETE FROM job WHERE id = $1 RETURNING *", [jobId]);
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const getPlatformStats = async () => {
    try {
        const users = await pool.query("SELECT COUNT(*) FROM users");
        const jobs = await pool.query("SELECT COUNT(*) FROM job");
        const applications = await pool.query("SELECT COUNT(*) FROM applications");
        const seekers = await pool.query("SELECT COUNT(*) FROM users WHERE role = 'seeker'");
        const recruiters = await pool.query("SELECT COUNT(*) FROM users WHERE role = 'recruiter'");
        return {
            totalUsers: parseInt(users.rows[0].count),
            totalJobs: parseInt(jobs.rows[0].count),
            totalApplications: parseInt(applications.rows[0].count),
            totalSeekers: parseInt(seekers.rows[0].count),
            totalRecruiters: parseInt(recruiters.rows[0].count),
        };
    } catch (err) {
        console.error(err);
        throw err;
    }
};