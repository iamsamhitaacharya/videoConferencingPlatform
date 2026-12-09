import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./routes/user.route.js";

dotenv.config();
const app = express();

const port = 8000;

app.get("/home", (req, res) => {
    return res.json({ message: "Hello world!" });
});

//necessary for POST req , without this express leaves req.body completely undefined.
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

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