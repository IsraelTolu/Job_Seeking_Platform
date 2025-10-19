import express from "express";
const app = express();

app.get("/", (req, res) => {
	res.send("Israel");
});

export default app;
