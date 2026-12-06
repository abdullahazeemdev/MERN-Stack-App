import express from "express";
import  {signupController, loginController } from "../controller/authController.js";

const userRoute = express.Router();

const userSingupRoute = userRoute.post("/signup", signupController)
const userLoginRoute = userRoute.post("/login", loginController)


export {userSingupRoute , userLoginRoute }