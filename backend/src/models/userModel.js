
import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, "Username is required"],
            unique: true,
            trim: true,
            minlength: [3, "Username must be at least 3 characters"]
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Password must be at least 6 characters"]
        },

        age: {
            type: Number,
            min: [13, "Age must be at least 13"],
            max: [100, "Age cannot exceed 100"]
        },

        // fullName: {
        //     type: String,
        //     trim: true
        // },

        // profileImage: {
        //     type: String,
        //     default: ""
        // },

        // bio: {
        //     type: String,
        //     maxlength: [200, "Bio cannot exceed 200 characters"],
        //     default: ""
        // },

        // isVerified: {
        //     type: Boolean,
        //     default: false
        // },

        role: {
            type: String,            
            required: true,
            default: "user"
        }
    },
    {
        timestamps: true
    }
);


const User = mongoose.model("User", userSchema);

export default User;
