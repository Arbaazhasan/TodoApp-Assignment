import Joi from "joi";

export const createTaskValidationSchema = Joi.object({
    title: Joi.string().trim().min(3).max(100).required(),
    description: Joi.string().trim().max(500).optional(),
    status: Joi.string().valid("pending", "in-progress", "completed").optional(),
});


export const updateTaskValidationSchema = Joi.object({
    title: Joi.string().trim().min(3).max(100).optional(),
    description: Joi.string().trim().max(500).optional(),
    status: Joi.string().valid("pending", "in-progress", "completed").optional(),
}).min(1); 

export const taskIdValidationSchema = Joi.object({
    id: Joi.string().length(24).hex().required(),
});
