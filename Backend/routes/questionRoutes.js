const express = require("express");
const router = express.Router();

const {
    createQuestion,
    getQuestions,
    getQuestionById,
    updateQuestion,
    deleteQuestion
} = require("../controllers/questionController");

const { protect, authorize } = require("../middleware/authMiddleware");


router.post("/", protect, authorize("admin", "teacher"), createQuestion);

router.get("/", protect, authorize("admin", "teacher"), getQuestions);

router.get("/:id", protect, authorize("admin", "teacher"), getQuestionById);

router.put("/:id", protect, authorize("admin", "teacher"), updateQuestion);

router.delete("/:id", protect, authorize("admin", "teacher"), deleteQuestion);

module.exports = router;