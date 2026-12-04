import User from "../models/userModel.js";
import { sucRes, errRes } from "../utils/response.js";

const signupController = async (req, res, next) => {
  try {
    const { username, email, password, age, bio } = req.body;

    // Hash password

    // Create user
    const user = new User({
      username,
      email,
      password,
      age,
      bio,
    });

    await user.save();

    return sucRes(201, true, "User signup successfully", res, {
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

export default signupController;
