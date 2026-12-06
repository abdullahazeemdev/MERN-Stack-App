import User from "../models/userModel.js";
import { sucRes, errRes } from "../utils/response.js";

const signupController = async (req, res) => {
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

    const user = await User.findOne({ $or: [{ email }, { password }] });

    if (!user) {
      return errRes(404, false, "user not found", res);
    }

    sucRes(202, true, "user login successfully", res, {
      id: user._id,
      username: user.username,
      email: user.email,
    });
  } catch (error) {
    errRes(404, false, "bad request", res);
  }
};

export { signupController, loginController };
