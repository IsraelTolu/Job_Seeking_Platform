
import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {
	const token =
		req.cookies?.token || req.header("Authorization")?.split(" ")[1];

	if (!token) {
		return res.status(401).json({ error: "Null token" });
	}

	jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
		if (err) {
			return res.status(403).json({ error: "Invalid token" });
		}

		req.user = user;
		next();
	});
};
