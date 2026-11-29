import express from "express";
import testController from "../controller/testController.js";
import verifyToken from "../middleware/auth.js";
const router = express.Router();

router.get('/colorblind/plates', verifyToken, testController.getColorBlindPlates);
router.post('/colorblind/submit', verifyToken, testController.submitColorBlindAttempt);

router.get('/acuity/letters', verifyToken, testController.getAcuityLetters);
router.post('/acuity/submit', verifyToken, testController.submitAcuityAttempt);

router.post('/blink/submit', verifyToken, testController.submitBlinkAttempt);

router.get('/history', verifyToken, testController.getHistory);

export default router;
