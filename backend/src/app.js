import express from "express";
import mongoose from "mongoose";

const app = express();

const port = 3000;

app.get("/home", (req, res) => {
    return res.json({ message: "Hello world!" });
});

app.listen(port, () => {
    console.log("SERVER IS LISTENING ON PORT 3000");
});