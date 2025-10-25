import jwt from "jsonwebtoken";

export const jwtToken = (user_id, user_firstname, user_email) => {
    const user = { user_id, user_firstname, user_email };
    const accessToken = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "15min" });
    const refreshToken = jwt.sign(user, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
    return { accessToken, refreshToken };
}