import express from "express";
import signupController from "../controller/authController.js";

const userRoute = express.Router();

userRoute.post("/signup", signupController)

export default userRoute