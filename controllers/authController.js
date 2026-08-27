import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";
import { createUser ,findUserByEmail, updateUserProfile} from "../models/user.js";
import { jwtToken } from "../utils/jwt-helper.js";
import bcrypt from 'bcryptjs'

const saltRounds = 10;

export const SignUp = async (req, res) => {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			console.log(errors);
			return res.status(400).json({ errors: errors.array() });
		}

		const { FirstName, LastName, Email, Password, ConfirmPassword, Role	} =
			req.body;

		if (Password !== ConfirmPassword) {
			return res.status(400).json({ message: "Passwords do not match" });
		}

		const hashedPassword = await bcrypt.hash(Password, saltRounds);

		// const user = await User.create({ FirstName, LastName, Email, password: hashedPassword });
		const user = await createUser(FirstName, LastName, Email, hashedPassword, Role);

		return res.status(201).json({ message: "User created", user});
	} catch (err) {
		console.error(err);
		return res.status(500).json({ message: "Server error" });
	}
};

export const Login = async (req, res) => {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		const { Email, Password } = req.body;

		const user = await findUserByEmail(Email);

		if (!user) {
			return res.status(400).json({ message: "Invalid credentials" });
		}

		const match = await bcrypt.compare(Password, user.password);
		if (!match) {
			return res.status(400).json({ message: "Invalid credentials" });
		}

		const tokens = jwtToken(user);

		// Set refresh token as cookie
		res.cookie("refreshToken", tokens.refreshToken, {
			httpOnly: true,
			secure: true,
		});

		return res.status(200).json({
			message: "Logged in successfully",
			accessToken: tokens.accessToken,
			refreshToken: tokens.refreshToken,
		});
	} catch (err) {
		console.error(err);
		return res.status(500).json({ message: "Server error" });
	}
};


export const UpdateProfile = async (req, res) => {
    try {
        const userId = req.user.user_id.id;
        const { firstName, lastName } = req.body;

        if (!firstName || firstName.length < 2) {
            return res.status(400).json({ message: "First name must be at least 2 characters" });
        }
        if (!lastName || lastName.length < 2) {
            return res.status(400).json({ message: "Last name must be at least 2 characters" });
        }

        const updatedUser = await updateUserProfile(userId, firstName, lastName);
        return res.status(200).json({ message: "Profile updated", user: updatedUser });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};
