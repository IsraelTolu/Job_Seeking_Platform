import express from "express";
import authRoute from "./routes/authRoute.js";
const app = express();


//middleware to parse json data
app.use(express.json());

//define routes
app.use("/api/auth", authRoute);




export default app;
