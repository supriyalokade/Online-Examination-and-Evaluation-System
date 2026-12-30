import { useEffect, useState } from "react";
import API from "../../services/api";

const initialForm = {
    questionText: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    subject: "",
    difficulty: "Easy",
    marks: 1
};

const Questions = () => {
    const [questions, setQuestions] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [message, setMessage] = useState("");

    const fetchQuestions = async () => {
        try {
            const { data } = await API.get("/questions");
            setQuestions(data.questions || data);
        } catch (error) {
            setMessage("Unable to load questions");
        }
    };

    useEffect(() => {
        fetchQuestions();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };

    const handleOption = (index, value) => {
        const options = [...form.options];
        options[index] = value;

        setForm({ ...form, options });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/questions", {
                ...form,
                correctAnswer: Number(form.correctAnswer),
                marks: Number(form.marks)
            });

            setMessage("Question added successfully");
            setForm(initialForm);
            fetchQuestions();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Error adding question"
            );
        }
    };

    const deleteQuestion = async (id) => {
        if (!window.confirm("Delete this question?")) return;

        try {
            await API.delete(`/questions/${id}`);
            setMessage("Question deleted");
            fetchQuestions();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Delete failed"
            );
        }
    };

    return (
        <div>
            <h1>Question Bank</h1>

            {message && <p>{message}</p>}

            <form className="panel" onSubmit={handleSubmit}>
                <h2>Add MCQ</h2>

                <textarea
                    name="questionText"
                    placeholder="Enter question"
                    value={form.questionText}
                    onChange={handleChange}
                    required
                />

                <input
                    name="subject"
                    placeholder="Subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                />

                {form.options.map((option, index) => (
                    <input
                        key={index}
                        placeholder={`Option ${index + 1}`}
                        value={option}
                        onChange={(e) =>
                            handleOption(index, e.target.value)
                        }
                        required
                    />
                ))}

                <label>Correct Answer</label>

                <select
                    name="correctAnswer"
                    value={form.correctAnswer}
                    onChange={handleChange}
                >
                    <option value={0}>Option 1</option>
                    <option value={1}>Option 2</option>
                    <option value={2}>Option 3</option>
                    <option value={3}>Option 4</option>
                </select>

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

                <input
                    type="number"
                    name="marks"
                    min="1"
                    value={form.marks}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Add Question</button>
            </form>

            <div className="panel">
                <h2>Available Questions</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Question</th>
                            <th>Subject</th>
                            <th>Difficulty</th>
                            <th>Marks</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {questions.map((q) => (
                            <tr key={q._id}>
                                <td>{q.questionText}</td>
                                <td>{q.subject}</td>
                                <td>{q.difficulty}</td>
                                <td>{q.marks}</td>
                                <td>
                                    <button
                                        className="danger"
                                        onClick={() => deleteQuestion(q._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Questions;