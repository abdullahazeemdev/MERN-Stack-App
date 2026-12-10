import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { sucRes, errRes } from "../utils/response.js";
import User from "../models/userModel.js";
import { sendEmailOTP } from "../service/email.js";

const signupController = async (req, res) => {
  try {
    const { username, email, password, age } = req.body;

    // Hash password
    const hashPassword = bcrypt.hashSync(password, 12);
    // Create user
    const user = new User({
      username,
      email,
      password: hashPassword,
      age,
    });

    // Generate otp
    const otp = uuidv4().slice(0, 6);

    // Save OTP in user
    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 5 * 60 * 1000);

    await sendEmailOTP(email, otp);

    await user.save();

    return sucRes(
      200,
      true,
      "OTP sent successfully. Please verify your email.",
      res,
      {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    );
  } catch (error) {
    if (error.name === "ValidationError") {
      return errRes(400, false, error.message, res);
    }

    return errRes(500, false, error.message, res);
  }
};

const loginController = async (req, res) => {
  const secret = process.env.JWT_SECRET_KEY;
  try {
    const { username, email, password } = req.body;
    if ((!username && !email) || !password) {
      return errRes(
        400,
        false,
        "username/email and password are required",
        res,
      );
    }

    const user = await User.findOne({ $or: [{ email }, { username }] });

    if (!user) {
      return errRes(404, false, "Invalid credentials", res);
    }

    const isMatch = bcrypt.compareSync(password, user.password); // true

    if (user.email !== email && user.username !== username) {
      return errRes(401, false, "Invalid credentials", res);
    }

    if (!isMatch) {
      return errRes(401, false, "Invalid credentials", res);
    }

    const token = jwt.sign({ id: user._id, email: user.email }, secret, {
      expiresIn: 5 * 60,
    });

    return sucRes(202, true, "user login successfully", res, {
      id: user._id,
      username: user.username,
      email: user.email,
      token,
    });
  } catch (error) {
    return errRes(500, false, "bad request", res);
  }
};

export { signupController, loginController };
