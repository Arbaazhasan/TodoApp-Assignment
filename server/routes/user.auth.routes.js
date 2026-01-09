import express from "express";
import { getUserProfile, loginUser, logoutUser, registerUser } from "../controller/user.auth.controller.js";
import { userAuthenticaiton } from "../middleware/auth.middleware.js";

const router = express.Router();


router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", logoutUser);
router.get('/profile', userAuthenticaiton, getUserProfile);

export default router