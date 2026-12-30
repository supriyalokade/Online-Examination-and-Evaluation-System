const Question = require("../models/Question");

const createQuestion = async (req, res) => {
    try {
        const question = await Question.create({
            ...req.body,
            createdBy: req.user._id
        });

        res.status(201).json(question);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getQuestions = async (req, res) => {
    try {
        const filter = req.user.role === "teacher"
            ? { createdBy: req.user._id }
            : {};

        const questions = await Question.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json(questions);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getQuestionById = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);

        if (!question) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        if (
            req.user.role === "teacher" &&
            String(question.createdBy) !== String(req.user._id)
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        res.status(200).json(question);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateQuestion = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);

        if (!question) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        if (
            req.user.role === "teacher" &&
            String(question.createdBy) !== String(req.user._id)
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const {
            questionText,
            options,
            correctAnswer,
            subject,
            difficulty,
            marks
        } = req.body;

        const updatedQuestion = await Question.findByIdAndUpdate(
            req.params.id,
            {
                questionText,
                options,
                correctAnswer,
                subject,
                difficulty,
                marks
            },
            { new: true, runValidators: true }
        );

        res.status(200).json(updatedQuestion);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteQuestion = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);

        if (!question) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        if (
            req.user.role === "teacher" &&
            String(question.createdBy) !== String(req.user._id)
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        await Question.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Question deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createQuestion,
    getQuestions,
    getQuestionById,
    updateQuestion,
    deleteQuestion
};