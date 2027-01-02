import {User} from "../models/user.model.js";   
import httpStatus from "http-status";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { Meeting } from "../models/meeting.model.js";

const login = async(req, res) => {
    const { username, password } = req.body;
    if(!username || !password){
        return res.status(httpStatus.BAD_REQUEST).json({message: "Username and Password are required"});
    }
    try{
        const user = await User.findOne ({username});
        if(!user){
            return res.status(httpStatus.NOT_FOUND).json({message: "User Not Found"});
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(httpStatus.UNAUTHORIZED).json({message: "Invalid Password"});
        }
        let token = crypto.randomBytes(16).toString('hex');
        user.token = token;
        await user.save();
        res.status(httpStatus.OK).json({token: token});
    }catch(error){
        console.error("Error logging in : ", error.message);
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({message: "Error logging in"});
    }
}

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

const getUserHistory = async(req,res) => {
    const {token} = req.query;
    try{
        const user = await User.findOne({token});
        if (!user) {
        return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid token" });
        }
        const meetings = await Meeting.find({user_id:user.username});
        res.json(meetings);
    }catch(e){
        console.log("Error fetching user history:", e.message);
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({message:"Something went wrong"});
    }
}

const addToHistory = async(req,res) => {
    const {token, meeting_code} = req.body;
    try{
        const user = await User.findOne({token});
        if (!user) {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid token" });
        }
        const newMeeting = new Meeting({user_id:user.username, meetingCode:meeting_code});
        await newMeeting.save();
        res.json({message:"Added to history"});
    }catch(e){
        console.log("Error adding to history:", e.message);
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({message:"Something went wrong"});
    }
}

export { login, register, addToHistory, getUserHistory };