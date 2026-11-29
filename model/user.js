import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            minlength: 3,
            maxlength: 50,
            required: true
        },
        username: {
            type: String,
            required: true,
            unique: true,
            email: true
        },
        password: {
            type: String,
            required: true,
            minlength: 6
        },
        gender: {
            type: String,
            enum: ["male", "female", "other"],
        }
    }
);
export default mongoose.model("User", userSchema);