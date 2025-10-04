import mongoose from "mongoose";

const loginSchema = new mongoose.Schema({
    username: { type: String, required: true },
    password: { type: String, required: true },
    }, { timestamps: true });
    
    export const Login = mongoose.model("login", loginSchema);

    