import ColorBlindPlate from '../model/ColorBlindPlate.js';
import AcuityLetter from '../model/AcuityLetter.js';
import TestAttempt from '../model/TestAttempt.js';

class testController {

    async getColorBlindPlates(req, res) {
        const plates = await ColorBlindPlate.find().select('-correctAnswer').sort({ order: 1 });
        res.status(200).json({
            success: true,
            data: plates,
            message: "Color blind plates fetched successfully"
        });
    }

    async submitColorBlindAttempt(req, res) {
        try {
            const { answers } = req.body; // [{ itemId, answer }]
            if (!Array.isArray(answers) || answers.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide answers"
                });
            }

            const plates = await ColorBlindPlate.find({
                _id: { $in: answers.map(a => a.itemId) }
            });
            const plateById = new Map(plates.map(p => [p._id.toString(), p]));

            const gradedAnswers = answers.map(a => {
                const plate = plateById.get(a.itemId);
                const correct = !!plate && plate.correctAnswer === a.answer;
                return { itemId: a.itemId, answer: a.answer, correct };
            });
            const correctCount = gradedAnswers.filter(a => a.correct).length;

            const attempt = await TestAttempt.create({
                userId: req.userId,
                testType: "color-blind",
                answers: gradedAnswers,
                result: { correctCount, total: gradedAnswers.length }
            });

            res.status(201).json({
                success: true,
                data: attempt,
                message: "Color blind test submitted successfully"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    async getAcuityLetters(req, res) {
        const letters = await AcuityLetter.find().sort({ order: 1 });
        res.status(200).json({
            success: true,
            data: letters,
            message: "Acuity letters fetched successfully"
        });
    }

    async submitAcuityAttempt(req, res) {
        try {
            const { answers } = req.body; // [{ itemId, answer }], in increasing-order of difficulty
            if (!Array.isArray(answers) || answers.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide answers"
                });
            }

            const letters = await AcuityLetter.find({
                _id: { $in: answers.map(a => a.itemId) }
            });
            const letterById = new Map(letters.map(l => [l._id.toString(), l]));

            let smallestSizeRead = null;
            const gradedAnswers = answers.map(a => {
                const letter = letterById.get(a.itemId);
                const correct = !!letter && letter.letter.toUpperCase() === a.answer.toUpperCase();
                if (correct && letter && (smallestSizeRead === null || letter.size < smallestSizeRead)) {
                    smallestSizeRead = letter.size;
                }
                return { itemId: a.itemId, answer: a.answer, correct };
            });

            const attempt = await TestAttempt.create({
                userId: req.userId,
                testType: "acuity",
                answers: gradedAnswers,
                result: { smallestSizeRead }
            });

            res.status(201).json({
                success: true,
                data: attempt,
                message: "Acuity test submitted successfully"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    async submitBlinkAttempt(req, res) {
        try {
            const { blinksPerMinute, durationSeconds } = req.body;
            if (typeof blinksPerMinute !== 'number' || blinksPerMinute < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide a valid blinksPerMinute value"
                });
            }

            let riskLevel;
            if (blinksPerMinute >= 15) {
                riskLevel = "normal";
            } else if (blinksPerMinute >= 10) {
                riskLevel = "mild-risk";
            } else {
                riskLevel = "high-risk";
            }

            const attempt = await TestAttempt.create({
                userId: req.userId,
                testType: "blink",
                result: { blinksPerMinute, durationSeconds, riskLevel }
            });

            res.status(201).json({
                success: true,
                data: attempt,
                message: "Blink test submitted successfully. This is a screening estimate, not a medical diagnosis."
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    async getHistory(req, res) {
        try {
            const attempts = await TestAttempt.find({ userId: req.userId }).sort({ createdAt: -1 });
            res.status(200).json({
                success: true,
                data: attempts,
                message: "Test history fetched successfully"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

}
export default new testController();
