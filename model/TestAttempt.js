import mongoose from "mongoose";
const testAttemptSchema = new mongoose.Schema(
    {
        userId : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User",
            required : true
        },
        testType : {
            type : String,
            enum : ["color-blind", "acuity", "blink"],
            required : true
        },
        testDate : {
            type : Date,
            default : Date.now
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
        result : {
            type : mongoose.Schema.Types.Mixed
        },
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
export default mongoose.model("TestAttempt", testAttemptSchema);
