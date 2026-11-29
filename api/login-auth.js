import express from "express";
import userController from "../controller/userController.js";
import verifyToken from "../middleware/auth.js";
const router = express.Router();

router.post('/login', userController.loginUser);
router.post('/register', userController.registerUser);
router.get('/user-list', userController.getUserList);
router.get('/me', verifyToken, userController.getUserDetails);

export default router;