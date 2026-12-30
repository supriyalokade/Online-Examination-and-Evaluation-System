
const Exam = require("../models/Exam");
const Question = require("../models/Question");
const mongoose = require("mongoose");

const getUserId = (req) => {
    return req.user?.id || req.user?._id;
};

const createExam = async (req, res) => {
    try {
        const {
            title,
            subject,
            description,
            questions,
            duration,
            startTime,
            endTime,
            status
        } = req.body;

        const teacherId = getUserId(req);

        if (!teacherId || !mongoose.isValidObjectId(teacherId)) {
            return res.status(401).json({
                message: "Invalid user authentication"
            });
        }

        if (!title || !subject || !duration || !startTime || !endTime) {
            return res.status(400).json({
                message: "Please provide all required exam details"
            });
        }

        if (!Array.isArray(questions) || questions.length === 0) {
            return res.status(400).json({
                message: "Select at least one question"
            });
        }

        if (questions.some(id => !mongoose.isValidObjectId(id))) {
            return res.status(400).json({
                message: "Invalid question ID"
            });
        }

        if (new Set(questions.map(String)).size !== questions.length) {
            return res.status(400).json({
                message: "Duplicate questions are not allowed"
            });
        }

        if (Number(duration) < 1) {
            return res.status(400).json({
                message: "Duration must be at least one minute"
            });
        }

        if (new Date(endTime) <= new Date(startTime)) {
            return res.status(400).json({
                message: "End time must be after start time"
            });
        }

        const selectedQuestions = await Question.find({
            _id: { $in: questions }
        });

        if (selectedQuestions.length !== questions.length) {
            return res.status(404).json({
                message: "One or more questions not found"
            });
        }

        if (
            req.user.role === "teacher" &&
            selectedQuestions.some(
                q => !q.createdBy ||
                q.createdBy.toString() !== teacherId.toString()
            )
        ) {
            return res.status(403).json({
                message: "You can only select your own questions"
            });
        }

        const totalMarks = selectedQuestions.reduce(
            (sum, question) => sum + Number(question.marks || 0),
            0
        );

        const exam = await Exam.create({
            title,
            subject,
            description: description || "",
            questions: selectedQuestions.map(q => q._id),
            totalMarks,
            duration: Number(duration),
            startTime,
            endTime,
            status: status || "draft",
            createdBy: teacherId
        });

        console.log("Exam saved successfully:", exam._id);

        return res.status(201).json({
            message: "Exam created successfully",
            exam
        });

    } catch (error) {
        console.error("Create Exam Error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};

const getAllExams = async (req, res) => {
    try {
        const filter = req.user.role === "admin"
            ? {}
            : { createdBy: getUserId(req) };

        const exams = await Exam.find(filter)
            .populate("createdBy", "name email role")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: exams.length,
            exams
        });

    } catch (error) {
        console.error("Get Exams Error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};

const getExamById = async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.id)
            .populate("questions")
            .populate("createdBy", "name email");

        if (!exam) {
            return res.status(404).json({
                message: "Exam not found"
            });
        }

        if (
            req.user.role !== "admin" &&
            exam.createdBy._id.toString() !== getUserId(req).toString()
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        return res.status(200).json(exam);

    } catch (error) {
        console.error("Get Exam Error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};

const updateExam = async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.id);

        if (!exam) {
            return res.status(404).json({
                message: "Exam not found"
            });
        }

        if (
            req.user.role !== "admin" &&
            exam.createdBy.toString() !== getUserId(req).toString()
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const {
            title,
            subject,
            description,
            questions,
            duration,
            startTime,
            endTime,
            status
        } = req.body;

        const start = startTime ?? exam.startTime;
        const end = endTime ?? exam.endTime;

        if (new Date(end) <= new Date(start)) {
            return res.status(400).json({
                message: "Invalid exam schedule"
            });
        }

        if (questions !== undefined) {
            if (
                !Array.isArray(questions) ||
                questions.length === 0 ||
                questions.some(id => !mongoose.isValidObjectId(id)) ||
                new Set(questions.map(String)).size !== questions.length
            ) {
                return res.status(400).json({
                    message: "Invalid questions"
                });
            }

            const selectedQuestions = await Question.find({
                _id: { $in: questions }
            });

            if (selectedQuestions.length !== questions.length) {
                return res.status(404).json({
                    message: "Question not found"
                });
            }

            if (
                req.user.role === "teacher" &&
                selectedQuestions.some(
                    q => !q.createdBy ||
                    q.createdBy.toString() !== getUserId(req).toString()
                )
            ) {
                return res.status(403).json({
                    message: "Access denied to selected questions"
                });
            }

            exam.questions = selectedQuestions.map(q => q._id);

            exam.totalMarks = selectedQuestions.reduce(
                (sum, q) => sum + Number(q.marks || 0),
                0
            );
        }

        if (title !== undefined) exam.title = title;
        if (subject !== undefined) exam.subject = subject;
        if (description !== undefined) exam.description = description;
        if (duration !== undefined) exam.duration = duration;
        if (startTime !== undefined) exam.startTime = startTime;
        if (endTime !== undefined) exam.endTime = endTime;
        if (status !== undefined) exam.status = status;

        await exam.save();

        return res.status(200).json({
            message: "Exam updated successfully",
            exam
        });

    } catch (error) {
        console.error("Update Exam Error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};

const deleteExam = async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.id);

        if (!exam) {
            return res.status(404).json({
                message: "Exam not found"
            });
        }

        if (
            req.user.role !== "admin" &&
            exam.createdBy.toString() !== getUserId(req).toString()
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        await Exam.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: "Exam deleted successfully"
        });

    } catch (error) {
        console.error("Delete Exam Error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createExam,
    getAllExams,
    getExamById,
    updateExam,
    deleteExam
};
