const User = require("../models/User");
const Question = require("../models/Question");
const Exam = require("../models/Exam");
const bcrypt = require("bcryptjs");

exports.createTeacher = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const teacher = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            role: "teacher"
        });

        res.status(201).json({
            message: "Teacher created successfully",
            teacher: {
                id: teacher._id,
                name: teacher.name,
                email: teacher.email,
                role: teacher.role
            }
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

exports.getTeachers = async (req, res) => {
    try {
        const teachers = await User.find({
            role: "teacher"
        }).select("-password");

        res.status(200).json(teachers);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getStudents = async (req, res) => {
    try {
        const students = await User.find({
            role: "student"
        }).select("-password");

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getDashboardStats = async (req, res) => {
    try {
        const teachers = await User.countDocuments({
            role: "teacher"
        });

        const students = await User.countDocuments({
            role: "student"
        });

        const questions = await Question.countDocuments();

        const exams = await Exam.countDocuments();

        res.status(200).json({
            teachers,
            students,
            questions,
            exams
        });

    } catch (error) {
        console.error("Dashboard error:", error);

        res.status(500).json({
            message: "Unable to load dashboard",
            error: error.message
        });
    }
};