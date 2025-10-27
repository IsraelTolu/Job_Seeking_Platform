import { findUserById } from "../models/user.js"
export const verifyUser = (allowedRoles = []) => {
    return async (req, res, next) => {
        try {
            const userId = req.user.user_id.id;
            if(!userId) {
                return res.status(401).json({ message: "Unauthorized: No user ID found in token" });
            }
            const user = await findUserById(userId);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            if (allowedRoles.length && !allowedRoles.includes(user.role)) {
                return res.status(403).json({ message: "Forbidden: You do not have access to this resource" });
            }
            req.user = user;
            next();
        }
        catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Server error" });
        }
    }
    
}