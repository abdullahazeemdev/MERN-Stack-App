import express from 'express'
import allUsersController from '../controller/allUsersController.js'

const allUsersRoute = express.Router()

allUsersRoute.get('/' , allUsersController)

export default allUsersRoute
