import catchAsyncError from "../middleware/catchAsyncError.js";
import Task from "../models/task.model.js";
import { createTaskValidationSchema, updateTaskValidationSchema, taskIdValidationSchema } from "../schemas/task.schema.js";
import ErrorHandler from "../utils/ErrorHandler.js";



export const createTask = catchAsyncError(async (req, res, next) => {

    const { error } = createTaskValidationSchema.validate(req.body);

    if (error) {
        return next(new ErrorHandler(error.details[0].message, 400));
    }

    const { title, description, status } = req.body;

    const task = await Task.create({
        title,
        description,
        status,
        userId: req.user._id,
    });

    res.status(201).json({
        success: true,
        message: "Task created successfully",
        task,
    });
});



export const updateTask = catchAsyncError(async (req, res, next) => {

    const { error: paramError } = taskIdValidationSchema.validate(req.params);
    if (paramError) {
        return next(new ErrorHandler("Invalid task ID", 400));
    }

    const { error } = updateTaskValidationSchema.validate(req.body);
    if (error) {
        return next(new ErrorHandler(error.details[0].message, 400));
    }

    const task = await Task.findOneAndUpdate(
        { _id: req.params.id, userId: req.user._id },
        req.body,
        { new: true, runValidators: true }
    );

    if (!task) {
        return next(new ErrorHandler("Task not found", 404));
    }

    res.status(200).json({
        success: true,
        message: "Task updated successfully",
        task,
    });
});



export const deleteTask = catchAsyncError(async (req, res, next) => {

    const { error } = taskIdValidationSchema.validate(req.params);
    if (error) {
        return next(new ErrorHandler("Invalid task ID", 400));
    }

    const task = await Task.findOneAndDelete({
        _id: req.params.id,
        userId: req.user._id,
    });

    if (!task) {
        return next(new ErrorHandler("Task not found", 404));
    }

    res.status(200).json({
        success: true,
        message: "Task deleted successfully",
    });
});



export const getAllTasks = catchAsyncError(async (req, res, next) => {

    const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: tasks.length,
        tasks,
    });
});