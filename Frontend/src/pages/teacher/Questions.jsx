import { useEffect, useState } from "react";
import API from "../../services/api";

const initialForm = {
    questionText: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    subject: "",
    difficulty: "Medium",
    marks: 1
};

const Questions = () => {
    const [questions, setQuestions] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [error, setError] = useState("");

    const fetchQuestions = async () => {
        try {
            const { data } = await API.get("/questions");
            setQuestions(data.questions || data);
        } catch (error) {
            setError("Unable to load questions");
        }
    };

    useEffect(() => {
        fetchQuestions();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleOptionChange = (index, value) => {
        const options = [...form.options];
        options[index] = value;

        setForm({ ...form, options });
    };

    const resetForm = () => {
        setForm(initialForm);
        setEditingId(null);
        setShowForm(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const payload = {
            ...form,
            correctAnswer: Number(form.correctAnswer),
            marks: Number(form.marks)
        };

        try {
            if (editingId) {
                await API.put(`/questions/${editingId}`, payload);
            } else {
                await API.post("/questions", payload);
            }

            resetForm();
            fetchQuestions();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to save question"
            );
        }
    };

    const handleEdit = (question) => {
        setForm({
            questionText: question.questionText,
            options: [...question.options],
            correctAnswer: question.correctAnswer,
            subject: question.subject,
            difficulty: question.difficulty,
            marks: question.marks
        });

        setEditingId(question._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this question?")) return;

        try {
            await API.delete(`/questions/${id}`);
            fetchQuestions();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to delete question"
            );
        }
    };

    return (
        <div className="teacher-page">
            <div className="page-header">
                <h1>Question Bank</h1>

                <button
                    className="primary-btn"
                    onClick={() => {
                        resetForm();
                        setShowForm(true);
                    }}
                >
                    + Add Question
                </button>
            </div>

            {error && <p className="error">{error}</p>}

            {showForm && (
                <form className="teacher-form" onSubmit={handleSubmit}>
                    <h2>
                        {editingId ? "Edit Question" : "Add Question"}
                    </h2>

                    <label>Question</label>
                    <textarea
                        name="questionText"
                        value={form.questionText}
                        onChange={handleChange}
                        required
                    />

                    {form.options.map((option, index) => (
                        <div key={index}>
                            <label>Option {index + 1}</label>
                            <input
                                value={option}
                                onChange={(e) =>
                                    handleOptionChange(index, e.target.value)
                                }
                                required
                            />
                        </div>
                    ))}

                    <label>Correct Answer</label>
                    <select
                        name="correctAnswer"
                        value={form.correctAnswer}
                        onChange={handleChange}
                    >
                        {form.options.map((option, index) => (
                            <option key={index} value={index}>
                                Option {index + 1}
                            </option>
                        ))}
                    </select>

                    <label>Subject</label>
                    <input
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                    />

                    <label>Difficulty</label>
                    <select
                        name="difficulty"
                        value={form.difficulty}
                        onChange={handleChange}
                    >
                        <option>Easy</option>
                        <option>Medium</option>
                        <option>Hard</option>
                    </select>

                    <label>Marks</label>
                    <input
                        type="number"
                        name="marks"
                        min="1"
                        value={form.marks}
                        onChange={handleChange}
                        required
                    />

                    <div className="teacher-actions">
                        <button className="primary-btn" type="submit">
                            {editingId ? "Update" : "Save Question"}
                        </button>

                        <button
                            className="secondary-btn"
                            type="button"
                            onClick={resetForm}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            <div className="table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Question</th>
                            <th>Subject</th>
                            <th>Difficulty</th>
                            <th>Marks</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {questions.map((question) => (
                            <tr key={question._id}>
                                <td>{question.questionText}</td>
                                <td>{question.subject}</td>
                                <td>{question.difficulty}</td>
                                <td>{question.marks}</td>
                                <td>
                                    <button
                                        className="edit-btn"
                                        onClick={() => handleEdit(question)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() =>
                                            handleDelete(question._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {questions.length === 0 && (
                    <p>No questions available.</p>
                )}
            </div>
        </div>
    );
};

export default Questions;