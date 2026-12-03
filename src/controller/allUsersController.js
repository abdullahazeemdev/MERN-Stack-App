import User from "../models/userModel.js"
import { errRes, sucRes } from "../utils/response.js"

const allUsersController = async(req , res) => {
    try {
        const allUsers = await User.find()
        sucRes(200 , true , "get all user fetched", res , allUsers)
    } catch (error) {
        errRes(400 , false , error.message,res)
    }

}

export default allUsersController