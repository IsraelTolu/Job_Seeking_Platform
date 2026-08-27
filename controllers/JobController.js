import { getAllJobs,createJob, updateJob, deleteJob, getAllAvailableJobs, getJobById } from "../models/Job.js";
export const getAllJobsRecruiter = async (req, res) => {
	try {
		const recruiterId = req.user.user_id.id;
		const getRecruiterJobs = await getAllJobs(recruiterId);
		if (getRecruiterJobs.length === 0) {
			return res
				.status(200)
				.json({ message: "You haven't created any jobs yet" });
		}
		res.status(200).json({
			message: "Here are all the jobs created by you",
			getRecruiterJobs,
		});
	} catch (err) {
		console.error(err);
		return res.status(500).json({ message: "server error" });
	}
};


export const createJobs = async (req, res) => {
	try {
		const recruiterId = req.user.user_id.id;

		const { title, description, location, company } = req.body;
		const createdJobs = await createJob(
			title,
			description,
			location,
			company,
			recruiterId
		);
		return res.status(201).json({
			message: "Job created successfully",
			jobs: createdJobs[0],
		});
	} catch (err) {
		console.error(err);
		return res.status(500).json({ message: "server error" });
	}
};


export const editJob = async (req, res) => {
	try {
		const { id } = req.params;
		const { title, description, location, company } = req.body
		const recruiterId = req.user.user_id.id;
		const updatedJob = await updateJob(title, description, location, company, id, recruiterId);
		if (!updatedJob) {
			return res.status(404).json({message: "Job not found"})
		}
		res.status(200).json({
			message: "Job updated successfully",
			job: updatedJob
		})
	}
	catch (err) {
		console.error(err);
		res.status(500).json({error: "failed to update job"})
	}
}


export const removeJob = async (req, res) => {
        try {
                const { id } = req.params
                const recruiterId = req.user.user_id.id
                const deletedJob = await deleteJob(id, recruiterId);
                if (!deletedJob) {
                        return res.status(404).json({message:"Job not found or you are unauthorised to do this"})
                }
                return res.status(200).json({message:"Job deleted successfully"})
        }
        catch (err) {
                console.error(err);
                res.status(500).json({error:"failed to delete job"})
        }
}

export const getAvailableJobs = async (req,res) => {
        const { search, location } = req.query;
        const availableJobs = await getAllAvailableJobs(search, location)
        return res.status(200).json({message:"These are all the available jobs",availableJobs })
}

export const getSingleJob = async (req, res) => {
        try {
                const { id } = req.params;
                const job = await getJobById(id);
                if (!job) {
                        return res.status(404).json({ message: "Job not found" });
                }
                return res.status(200).json({ message: "Job found", job });
        } catch (err) {
                console.error(err);
                return res.status(500).json({ message: "server error" });
        }
};