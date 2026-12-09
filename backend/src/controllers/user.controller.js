import {User} from "../models/user.model.js";   
import httpStatus from "http-status";
import bcrypt from "bcrypt";

const register = async (req, res) => {
    const { name, username, password } = req.body;
    try{
        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(httpStatus.FOUND).json({message: "Username already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({name, username, password:hashedPassword});
        await newUser.save();
        res.status(httpStatus.CREATED).json({message: "User registered successfully"});
    } catch (error) {
        console.error("Error registering user:", error.message);
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({message: "Error registering user"});
    }

}