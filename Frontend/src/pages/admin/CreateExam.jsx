import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

const CreateExam = () => {
    const [questions, setQuestions] = useState([]);
    const [selected, setSelected] = useState([]);
    const [message, setMessage] = useState("");

    const [form, setForm] = useState({
        title: "",
        subject: "",
        description: "",
        duration: 30,
        startTime: "",
        endTime: "",
        status: "draft"
    });

    const navigate = useNavigate();

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const { data } = await API.get("/questions");
                setQuestions(data.questions || data);
            } catch (error) {
                setMessage("Unable to load questions");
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
        setSelected((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    };

    const totalMarks = questions
        .filter((q) => selected.includes(q._id))
        .reduce((sum, q) => sum + Number(q.marks), 0);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (selected.length === 0) {
            setMessage("Select at least one question");
            return;
        }

        if (new Date(form.endTime) <= new Date(form.startTime)) {
            setMessage("End time must be after start time");
            return;
        }

        try {
            await API.post("/exams", {
                ...form,
                duration: Number(form.duration),
                questions: selected,
                startTime: new Date(form.startTime).toISOString(),
                endTime: new Date(form.endTime).toISOString()
            });

            navigate("/admin/exams");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Error creating exam"
            );
        }
    };

    return (
        <div>
            <h1>Create Examination</h1>

            {message && <p className="error">{message}</p>}

            <form className="panel" onSubmit={handleSubmit}>
                <input
                    name="title"
                    placeholder="Exam title"
                    value={form.title}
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

                <textarea
                    name="description"
                    placeholder="Exam instructions"
                    value={form.description}
                    onChange={handleChange}
                />

                <label>Duration (minutes)</label>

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

                <label>Exam Status</label>

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                </select>

                <h2>Select Questions</h2>

                {questions.map((q) => (
                    <label className="question-item" key={q._id}>
                        <input
                            type="checkbox"
                            checked={selected.includes(q._id)}
                            onChange={() => toggleQuestion(q._id)}
                        />

                        {q.questionText} — {q.marks} marks
                    </label>
                ))}

                <p>Selected Questions: {selected.length}</p>
                <p>Total Marks: {totalMarks}</p>

                <button type="submit">Create Exam</button>
            </form>
        </div>
    );
};

export default CreateExam;