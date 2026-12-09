import User from "../models/userModel.js";
import jwt from "jsonwebtoken";
import { errRes, sucRes } from "../utils/response.js";

const allUsersController = async (req, res) => {
  try {
    const { limit = 2, page = 1, ...query } = req.query;

    const dataLimit = Number(limit);
    const currentPage = Number(page);

    const skip = (currentPage - 1) * dataLimit;

    const allUsers = await User.find(query).limit(dataLimit).skip(skip);

    return sucRes(
      200,
      true,
      "Get all users fetched successfully",
      res,
      allUsers,
    );
  } catch (error) {
    return errRes(400, false, error.message, res);
  }
};

const updatedUser = async(req, res) => {
  try {
    const token = req.headers.authorization && req.headers.authorization.split(" ")[1];
    if (!token) {
      return errRes(401, false, "Token not provided", res);
    }
    var decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    console.log(decoded);

    const updateUser = await User.findByIdAndUpdate(decoded.id , req.body);

    sucRes(200, true, "user updated successfully", res,);
  } catch (error) {
    return errRes(401, false, error.message, res);
  }
};

export { allUsersController, updatedUser };