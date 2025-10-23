
import { validationResult } from "express-validator";
import bcrypt from "bcryptjs";

const saltRounds = 10;

export const SignUp = async (req, res) => {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			console.log(errors);
			return res.status(400).json({ errors: errors.array() });
		}

		const { FirstName, LastName, Email, Password, ConfirmPassword } =
			req.body;

		if (Password !== ConfirmPassword) {
			return res.status(400).json({ message: "Passwords do not match" });
		}

		const hashedPassword = await bcrypt.hash(Password, saltRounds);

		// TODO: save user to DB (example placeholder)
		// const user = await User.create({ FirstName, LastName, Email, password: hashedPassword });

		return res.status(201).json({ message: "User created" });
	} catch (err) {
		console.error(err);
		return res.status(500).json({ message: "Server error" });
	}
};

export const Login = async (req, res) => {
	try {da
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		const { Email, Password } = req.body;

		// TODO: fetch user from DB by email
		// const user = await User.findOne({ email: Email });
		const user = null; // replace with DB lookup

		if (!user) {
			return res.status(400).json({ message: "Invalid credentials" });
		}

		const match = await bcrypt.compare(Password, user.password);
		if (!match) {
			return res.status(400).json({ message: "Invalid credentials" });
		}

		// TODO: generate and return auth token (JWT)
		return res.json({ message: "Logged in" });
	} catch (err) {
		console.error(err);
		return res.status(500).json({ message: "Server error" });
	}
};
