import { saveJob, unsaveJob, getSavedJobs } from "../models/SavedJob.js";

export const addSavedJob = async (req, res) => {
    try {
        const seekerId = req.user.user_id.id;
        const { jobId } = req.params;
        const saved = await saveJob(jobId, seekerId);
        return res.status(201).json({ message: "Job saved", saved });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};

export const removeSavedJob = async (req, res) => {
    try {
        const seekerId = req.user.user_id.id;
        const { jobId } = req.params;
        const removed = await unsaveJob(jobId, seekerId);
        if (!removed) {
            return res.status(404).json({ message: "Saved job not found" });
        }
        return res.status(200).json({ message: "Job unsaved" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};

export const getMySavedJobs = async (req, res) => {
    try {
        const seekerId = req.user.user_id.id;
        const savedJobs = await getSavedJobs(seekerId);
        return res.status(200).json({ message: "Your saved jobs", savedJobs });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};