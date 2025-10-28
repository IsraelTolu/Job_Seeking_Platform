
export const verifyUser = (allowedRoles = []) => {
	return async (req, res, next) => {
		const userRole = req.user.user_id.role;
		if (!allowedRoles.includes(userRole)) {
			return res.status(403).json({ message: "access denied" });
		}
		next();
	};
};
