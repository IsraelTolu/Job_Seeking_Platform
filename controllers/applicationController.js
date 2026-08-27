import {
    createApplication,
    getApplicationsBySeeker,
    getApplicationsByJob,
    hasAlreadyApplied,
    updateApplicationStatus,
} from "../models/Application.js";

export const applyToJob = async (req, res) => {
    try {
        const seekerId = req.user.user_id.id;
        const { jobId } = req.params;
        const { coverLetter, linkedinUrl, phone } = req.body;

        const alreadyApplied = await hasAlreadyApplied(jobId, seekerId);
        if (alreadyApplied) {
            return res.status(400).json({ message: "You have already applied to this job" });
        }

        const resumeFilename = req.file ? req.file.filename : null;

        const application = await createApplication(
            jobId,
            seekerId,
            coverLetter,
            linkedinUrl,
            phone,
            resumeFilename
        );

        return res.status(201).json({ message: "Application submitted", application });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};

export const getMyApplications = async (req, res) => {
    try {
        const seekerId = req.user.user_id.id;
        const applications = await getApplicationsBySeeker(seekerId);
        return res.status(200).json({ message: "Your applications", applications });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};

export const getJobApplicants = async (req, res) => {
    try {
        const recruiterId = req.user.user_id.id;
        const { jobId } = req.params;
        const applicants = await getApplicationsByJob(jobId, recruiterId);
        return res.status(200).json({ message: "Applicants for this job", applicants });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};

export const updateStatus = async (req, res) => {
    try {
        const recruiterId = req.user.user_id.id;
        const { id } = req.params;
        const { status } = req.body;

        const validStatuses = ["applied", "reviewed", "accepted", "rejected"];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid status value" });
        }

        const updated = await updateApplicationStatus(id, recruiterId, status);
        if (!updated) {
            return res.status(404).json({ message: "Application not found or unauthorized" });
        }

        return res.status(200).json({ message: "Status updated", application: updated });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};