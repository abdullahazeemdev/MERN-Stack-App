import express from 'express';
import dotenv from 'dotenv';
import cors from "cors"
import connectDB from './db/connectDB.js';
import { sucRes } from './utils/response.js';
import userRoute from './routes/authRoutes.js';
import allUsersRoute from './routes/usersRoutes.js';


dotenv.config();


const PORT = process.env.PORT
const app = express();


app.use(express.json())
app.use(cors())


app.get("/api/health", (req, res) => {
    try {
        return sucRes(200, true, "Health is good", res);
    } catch (error) {
        return errRes(500, false, error.message, res);
    }
});

app.use("/api/auth" , userRoute)
app.use("/api/users" , allUsersRoute)


app.listen(PORT , () => {
    console.log(`server is listening on port ${PORT}`)
    connectDB();
})