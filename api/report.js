import express from "express";
import reportController from "../controller/reportController.js";
const router = express.Router();
router.get('/user-report/:userId', reportController.getUserReport);
export default router;