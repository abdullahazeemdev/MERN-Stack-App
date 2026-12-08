import express from 'express'
import {allUsersController , updatedUser} from '../controller/allUsersController.js'

const allUsersRoute = express.Router()

allUsersRoute.get('/' , allUsersController)
allUsersRoute.put('/updatedUser' ,  updatedUser)

export default allUsersRoute
