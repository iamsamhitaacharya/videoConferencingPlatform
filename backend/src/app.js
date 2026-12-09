import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";


const app = express();
dotenv.config();

const port = 3000;

app.get("/home", (req, res) => {
    return res.json({ message: "Hello world!" });
});

const start = async () => {
    try {
        const connectionDb = await mongoose.connect(process.env.MONGO_URI);
        console.log(`CONNECTED TO MONGODB: ${connectionDb.connection.host}`);

        app.listen(port, () => {
            console.log(`SERVER IS LISTENING ON PORT ${port}`);
        });
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

start();