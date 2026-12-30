import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileQuestion, ClipboardList } from "lucide-react";
import API from "../../services/api";

const Dashboard = () => {
    const [stats, setStats] = useState({
        questions: 0,
        exams: 0
    });

    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [questionsRes, examsRes] = await Promise.all([
                    API.get("/questions"),
                    API.get("/exams")
                ]);

                const questions =
                    questionsRes.data.questions || questionsRes.data;

                const exams =
                    examsRes.data.exams || examsRes.data;

                setStats({
                    questions: questions.length,
                    exams: exams.length
                });
            } catch (error) {
                setError("Unable to load dashboard");
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="teacher-page">
            <h1>Teacher Dashboard</h1>
            <p>Overview of your questions and examinations.</p>

            {error && <p className="error">{error}</p>}

            <div className="stats-grid">
                <div className="stat-card">
                    <FileQuestion size={30} />
                    <h3>Total Questions</h3>
                    <h2>{stats.questions}</h2>
                </div>

                <div className="stat-card">
                    <ClipboardList size={30} />
                    <h3>Total Exams</h3>
                    <h2>{stats.exams}</h2>
                </div>
            </div>

            <div className="teacher-actions">
                <button
                    className="primary-btn"
                    onClick={() => navigate("/teacher/questions")}
                >
                    Manage Questions
                </button>

                <button
                    className="primary-btn"
                    onClick={() => navigate("/teacher/create-exam")}
                >
                    Create Exam
                </button>
            </div>
        </div>
    );
};

export default Dashboard;