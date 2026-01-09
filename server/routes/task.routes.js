import express from "express";
import { userAuthenticaiton } from "../middleware/auth.middleware.js";
import { createTask, deleteTask, getAllTasks, updateTask } from "../controller/task.controller.js";

const router = express.Router();

router.post('/create', userAuthenticaiton, createTask);
router.put('/update/:id', userAuthenticaiton, updateTask);
router.delete('/delete/:id', userAuthenticaiton, deleteTask);
router.get('/getalltask', userAuthenticaiton, getAllTasks);

export default router