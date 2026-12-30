const express = require("express");

const router = express.Router();

const {
    createTeacher,
    getTeachers,
    getStudents,
    getDashboardStats
} = require("../controllers/adminController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

router.use(protect);
router.use(authorize("admin"));

router.post("/teachers", createTeacher);

router.get("/teachers", getTeachers);

router.get("/students", getStudents);

router.get("/dashboard", getDashboardStats);

module.exports = router;