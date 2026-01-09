import mongoose from "mongoose";
import catchAsyncError from "../middleware/catchAsyncError.js";

const db_connect = () => {
    mongoose.connect(`${process.env.MONGO_URI}`, { dbName: "TodoApp" }).then((res) => {
        console.log("Database Connected.");
    }).catch((e) => {
        console.log("Database Error : ", e)
    });
};

export default db_connect;