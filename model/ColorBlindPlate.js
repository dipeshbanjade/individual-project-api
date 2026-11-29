import mongoose from "mongoose";
const colorBlindPlateSchema = new mongoose.Schema(
    {
        imageUrl : String,
        correctAnswer : String,
        options : [String],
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
export default mongoose.model("ColorBlindPlate", colorBlindPlateSchema);