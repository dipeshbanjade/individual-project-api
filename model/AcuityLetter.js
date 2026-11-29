import mongoose from "mongoose";
const acuityLetterSchema = new mongoose.Schema(
    {
        letter : String,
        size : Number,
        order : Number,
         createdAt : {
            type : Date,
            default : Date.now
        },
        updatedAt : {
            type : Date,
            default : Date.now
        }
    }
);
export default mongoose.model("AcuityLetter", acuityLetterSchema);