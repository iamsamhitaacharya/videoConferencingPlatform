import {login, register} from "../controllers/user.controller.js";
import Router from "express";   

const router = Router();

router.route("/login").post(login);
router.route("/register").post(register);

export default router;

//another method  ** difference between ES and common js module 
// import * as userController from "../controllers/user.controller.js";

// router.route("/login").post(userController.login);
// router.route("/register").post(userController.register);
