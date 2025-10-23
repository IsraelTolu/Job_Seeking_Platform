import express from "express";
import { body } from "express-validator";

export const SignUpValidator = [
	body("FirstName")
		.notEmpty()
		.withMessage("Field cannot be empty")
		.isLength({ min: 6 })
		.withMessage("First Name must be at least 6 Characters"),

	body("LastName")
		.notEmpty()
		.withMessage("Field cannot be empty")
		.isLength({ min: 6 })
		.withMessage("Last Name must be at least 6 Characters"),

	body("Email")
		.isEmail()
		.withMessage("Please enter a valid email")
		.normalizeEmail(),

	body("Password")
		.notEmpty()
		.withMessage("Field cannot be empty")
		.isLength({ min: 8 })
		.withMessage("Password muat be at least 8 characters long")
		.isAlphanumeric()
		.withMessage("Password must contain at least one alphabet or number"),

	body("ConfirmPassword").custom((value, { req }) => {
		if (value !== req.body.Password) {
			throw new Error("Confirm Password does not match Password");
		}
		return true;
	}),
];

export const LoginValidator = [
	body("Email")
		.isEmail()
		.withMessage("Please enter a valid email")
		.normalizeEmail(),
    body("Password")
        .notEmpty()
        .withMessage("Field cannot be empty"),
];
