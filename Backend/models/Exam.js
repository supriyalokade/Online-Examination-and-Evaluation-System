
const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        subject: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            default: ""
        },
        questions: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Question",
                required: true
            }
        ],
        totalMarks: {
            type: Number,
            required: true
        },
        duration: {
            type: Number,
            required: true,
            min: 1
        },
        startTime: {
            type: Date,
            required: true
        },
        endTime: {
            type: Date,
            required: true
        },
        status: {
            type: String,
            enum: ["draft", "scheduled", "published", "completed"],
            default: "draft"
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Exam", examSchema);
