import {
    getAllUsers,
    getAllJobsAdmin,
    deleteUserById,
    deleteJobById,
    getPlatformStats,
} from "../models/Admin.js";

export const listUsers = async (req, res) => {
    try {
        const users = await getAllUsers();
        return res.status(200).json({ message: "All users", users });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};

export const listJobs = async (req, res) => {
    try {
        const jobs = await getAllJobsAdmin();
        return res.status(200).json({ message: "All jobs", jobs });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};

export const removeUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await deleteUserById(id);
        if (!deleted) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ message: "User deleted" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};

export const removeJob = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await deleteJobById(id);
        if (!deleted) {
            return res.status(404).json({ message: "Job not found" });
        }
        return res.status(200).json({ message: "Job deleted" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};

export const stats = async (req, res) => {
    try {
        const platformStats = await getPlatformStats();
        return res.status(200).json({ message: "Platform stats", stats: platformStats });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};