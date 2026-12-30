
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

const CreateExam = () => {
    const navigate = useNavigate();

    const [questions, setQuestions] = useState([]);
    const [selectedQuestions, setSelectedQuestions] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        title: "",
        subject: "",
        description: "",
        duration: 30,
        startTime: "",
        endTime: "",
        status: "draft"
    });

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const { data } = await API.get("/questions");
                setQuestions(data.questions || data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load questions"
                );
            }
        };

        fetchQuestions();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const toggleQuestion = (id) => {
        setSelectedQuestions((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    };

    const totalMarks = questions
        .filter((question) =>
            selectedQuestions.includes(question._id)
        )
        .reduce(
            (total, question) => total + Number(question.marks || 0),
            0
        );

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (selectedQuestions.length === 0) {
            setError("Select at least one question");
            return;
        }

        if (
            !form.startTime ||
            !form.endTime ||
            new Date(form.endTime) <= new Date(form.startTime)
        ) {
            setError("End time must be after start time");
            return;
        }

        try {
            setLoading(true);

            const examData = {
                ...form,
                duration: Number(form.duration),
                questions: selectedQuestions,
                startTime: new Date(form.startTime).toISOString(),
                endTime: new Date(form.endTime).toISOString()
            };

            const response = await API.post("/exams", examData);

            console.log("Exam created:", response.data);

            navigate("/teacher/exams");

        } catch (error) {
            console.error("Create exam error:", error.response?.data || error);

            setError(
                error.response?.data?.message ||
                "Unable to create exam"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="teacher-page">
            <h1>Create Examination</h1>

            {error && <p className="error">{error}</p>}

            <form className="teacher-form" onSubmit={handleSubmit}>
                <label>Exam Title</label>
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <label>Subject</label>
                <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                />

                <label>Description</label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                />

                <label>Duration (Minutes)</label>
                <input
                    type="number"
                    name="duration"
                    min="1"
                    value={form.duration}
                    onChange={handleChange}
                    required
                />

                <label>Start Date and Time</label>
                <input
                    type="datetime-local"
                    name="startTime"
                    value={form.startTime}
                    onChange={handleChange}
                    required
                />

                <label>End Date and Time</label>
                <input
                    type="datetime-local"
                    name="endTime"
                    value={form.endTime}
                    onChange={handleChange}
                    required
                />

                <h2>Select Questions</h2>

                <p>Selected Questions: {selectedQuestions.length}</p>
                <p>Total Marks: {totalMarks}</p>

                <div className="question-list">
                    {questions.length === 0 ? (
                        <p>No questions available. Add questions first.</p>
                    ) : (
                        questions.map((question) => (
                            <label
                                className="question-option"
                                key={question._id}
                            >
                                <input
                                    type="checkbox"
                                    checked={selectedQuestions.includes(
                                        question._id
                                    )}
                                    onChange={() =>
                                        toggleQuestion(question._id)
                                    }
                                />

                                <span>
                                    {question.questionText}
                                    {" — "}
                                    {question.marks} marks
                                </span>
                            </label>
                        ))
                    )}
                </div>

                <button
                    className="primary-btn"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Creating..." : "Create Exam"}
                </button>
            </form>
        </div>
    );
};

export default CreateExam;
