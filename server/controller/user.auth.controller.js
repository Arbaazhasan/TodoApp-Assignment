import catchAsyncError from "../middleware/catchAsyncError.js";
import { User } from "../models/user.model.js";
import { userLoginValidationSchema, userRegisterValidationSchema } from "../schemas/user.schema.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";

export const registerUser = catchAsyncError(async (req, res, next) => {

    const data = req.body;

    const { error } = userRegisterValidationSchema.validate(data);

    if (error) return next(new ErrorHandler(error.details[0].message, 400));

    const { name, email, password } = data;

    const isUserExists = await User.findOne({ email: email });

    if (isUserExists) return next(new ErrorHandler("Email already registered", 400))

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);
    console.log("did")
    res.status(201).cookie("token", token, {
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly: true,
    }).json({
        success: true,
        message: "Successfully registered.",
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
        }
    });
});



export const loginUser = catchAsyncError(async (req, res, next) => {

    const { error } = userLoginValidationSchema.validate(req.body);

    if (error) return next(new ErrorHandler(error.details[0].message, 400));

    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (!user) return next(new ErrorHandler("Invalid email or password", 400));

    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
        return next(new ErrorHandler("Invalid email or password", 400));
    }

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "1d"
    });

    res.status(200).cookie("token", token, {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24,
    }).json({
        success: true,
        message: "Login successful",
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
        }
    });
});



export const logoutUser = catchAsyncError(async (req, res, next) => {
    res.status(200)
        .cookie("token", "", {
            httpOnly: true,
            expires: new Date(0)
        })
        .json({
            success: true,
            message: "Logged out successfully"
        });
});


export const getUserProfile = catchAsyncError(async (req, res, next) => {

    res.status(200).json({
        success: true,
        message: req.user,
    })
});