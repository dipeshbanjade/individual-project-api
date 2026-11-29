import mongoose from "mongoose";
const colorBlindPlateSchema = new mongoose.Schema(
    {
        userId : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User",
            required : true
        },
        testType : {
            type : String,
            enum : ["color-blind", "acuity"],
            required : true
        },
        testDate : {
            type : Date,
            required : true
        },
        answers : [{
            itemId : {
                type : mongoose.Schema.Types.ObjectId,
                required : true
            },
            answer : {
                type : String,
                required : true
            },
            correct : {
                type : Boolean,
                required : true
            }
        }],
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
export default mongoose.model("TestAttempt", colorBlindPlateSchema);
