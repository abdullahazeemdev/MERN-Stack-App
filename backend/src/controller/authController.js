import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { sucRes, errRes } from "../utils/response.js";
import User from "../models/userModel.js";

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

    await user.save();

    return sucRes(200, true, "User signup successfully", res, {
      id: user._id,
      username: user.username,
      email: user.email,
    });
  } catch (error) {
    // if (error.code === 11000) {
    //   const field = Object.keys(error.keys)[0];
    //   return errRes(409, false, `${field} already exists`, res);
    // }
    if (error.name === "ValidationError") {
      return errRes(400, false, error.message, res);
    }

    return errRes(500, false, error.message, res);
  }
};

const loginController = async (req, res) => {
  const secret = process.env.JWT_SECRET_KEY 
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

    const isMatch = bcrypt.compareSync(password , user.password); // true

    if (
      (user.email !== email && user.username !== username) ||
      !isMatch
    ) {
      return errRes(401, false, "Invalid credentials", res);
    }

    const token = jwt.sign(
      {id : user._id, email : user.email},
      secret,
      { expiresIn: 5 * 60 },
    );

    return sucRes(202, true, "user login successfully", res, {
      id: user._id,
      username: user.username,
      email: user.email,
      token
    });
  } catch (error) {
    return errRes(500, false, "bad request", res);
  }
};

export { signupController, loginController };
