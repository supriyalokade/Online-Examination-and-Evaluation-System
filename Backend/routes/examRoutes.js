const express = require("express");

const router = express.Router();

const {
    createExam,
    getAllExams,
    getExamById,
    updateExam,
    deleteExam
} = require("../controllers/examController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

router.use(protect);
router.use(authorize("admin", "teacher"));

router.post("/", createExam);

router.get("/", getAllExams);

router.get("/:id", getExamById);

router.put("/:id", updateExam);

router.delete("/:id", deleteExam);

module.exports = router;