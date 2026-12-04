import User from "../models/userModel.js";
import { errRes, sucRes } from "../utils/response.js";

const allUsersController = async (req, res) => {
  try {
    const { limit = 2, page = 1, ...query } = req.query;

    const dataLimit = Number(limit);
    const currentPage = Number(page);

    const skip = (currentPage - 1) * dataLimit;

    const allUsers = await User.find(query).limit(dataLimit).skip(skip);

    return sucRes(200,true,"Get all users fetched successfully",res,allUsers,);
  } catch (error) {
    return errRes(400, false, error.message, res);
  }
};

export default allUsersController;
