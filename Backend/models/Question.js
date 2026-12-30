const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
    {
        questionText: {
            type: String,
            required: true,
            trim: true
        },

        options: {
            type: [String],
            required: true,
            validate: {
                validator: (value) =>
                    value.length === 4 &&
                    value.every((option) => option.trim()),
                message: "Exactly 4 non-empty options are required"
            }
        },

        correctAnswer: {
            type: Number,
            required: true,
            enum: [0, 1, 2, 3]
        },

        subject: {
            type: String,
            required: true,
            trim: true
        },

        difficulty: {
            type: String,
            enum: ["Easy", "Medium", "Hard"],
            default: "Easy"
        },

        marks: {
            type: Number,
            default: 1,
            min: 1
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Question", questionSchema);