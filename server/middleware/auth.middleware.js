import { User } from "../models/user.model.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import jwt from 'jsonwebtoken'
import catchAsyncError from "./catchAsyncError.js";

export const userAuthenticaiton = catchAsyncError(async (req, res, next) => {

    const { token } = req.cookies;

    if (!token) return next(new ErrorHandler("Login first!", 400));

    const decodeUser_id = jwt.verify(token, process.env.JWT_SECRET);

    const isUserExists = await User.findById(decodeUser_id._id);

    if (!isUserExists) return next(new ErrorHandler("Session Expired", 400));

    req.user = isUserExists;

    next();
});