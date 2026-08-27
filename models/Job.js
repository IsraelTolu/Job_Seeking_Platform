import pool from "../config/db.js";

export const getAllJobs = async (recruiterId) => {
	try {
		const jobs = await pool.query(
			"SELECT * FROM job WHERE recruiter_id = $1",
			[recruiterId]
		);
		const myJobs = jobs.rows;
		return myJobs;
	} catch (err) {
		console.error(err);
		throw err;
	}
};

export const createJob = async (
	title,
	description,
	location,
	company,
	recruiter_id
) => {
	try {
		const createMyJob = await pool.query(
			"INSERT INTO job(title, description, location, company, recruiter_id) VALUES($1, $2, $3, $4, $5) RETURNING *",
			[title, description, location, company, recruiter_id]
		);
		return createMyJob.rows;
	} catch (err) {
		console.error(err);
		throw err;
	}
};

export const updateJob = async (
	title,
	description,
	location,
	company,
	jobId,
	recruiterId
) => {
	try {
		const result = await pool.query(
			"UPDATE job SET title = $1, description = $2, location= $3, company = $4 WHERE id = $5 AND recruiter_id = $6 RETURNING *",
			[title, description, location, company, jobId, recruiterId]
		);
		return result.rows[0];
	} catch (err) {
		console.error(err);
		throw err;
	}
};

export const deleteJob = async (jobId, recruiterId) => {
	try {
		const result = await pool.query(
			"DELETE FROM job WHERE id = $1 AND recruiter_id = $2 RETURNING *",
			[jobId, recruiterId]
		);
		return result.rows[0];
	} catch (err) {
		console.error(err);
		throw err;
	}
};

export const getAllAvailableJobs = async (search, location) => {
        try {
                let query = "SELECT * FROM job WHERE 1=1";
                const params = [];

                if (search) {
                        params.push(`%${search}%`);
                        query += ` AND (title ILIKE $${params.length} OR company ILIKE $${params.length})`;
                }

                if (location) {
                        params.push(`%${location}%`);
                        query += ` AND location ILIKE $${params.length}`;
                }

                query += " ORDER BY created_at DESC";

                const result = await pool.query(query, params);
                return result.rows;
        }
        catch(err){
                console.error(err)
                throw err
        }
}

export const getJobById = async (jobId) => {
        try {
                const result = await pool.query("SELECT * FROM job WHERE id = $1", [jobId]);
                return result.rows[0];
        } catch (err) {
                console.error(err);
                throw err;
        }
};