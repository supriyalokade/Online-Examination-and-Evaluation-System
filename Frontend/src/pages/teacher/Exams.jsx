import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

const Exams = () => {
    const [exams, setExams] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const fetchExams = async () => {
        try {
            const { data } = await API.get("/exams");
            setExams(data.exams || data);
        } catch (error) {
            setError("Unable to load exams");
        }
    };

    useEffect(() => {
        fetchExams();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this exam?")) return;

        try {
            await API.delete(`/exams/${id}`);
            fetchExams();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to delete exam"
            );
        }
    };

    return (
        <div className="teacher-page">
            <div className="page-header">
                <h1>My Examinations</h1>

                <button
                    className="primary-btn"
                    onClick={() => navigate("/teacher/create-exam")}
                >
                    + Create Exam
                </button>
            </div>

            {error && <p className="error">{error}</p>}

            <div className="table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Exam Title</th>
                            <th>Duration</th>
                            <th>Total Marks</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {exams.map((exam) => (
                            <tr key={exam._id}>
                                <td>{exam.title}</td>
                                <td>{exam.duration} minutes</td>
                                <td>{exam.totalMarks}</td>
                                <td>{exam.status || "Scheduled"}</td>
                                <td>
                                    <button
                                        className="delete-btn"
                                        onClick={() =>
                                            handleDelete(exam._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {exams.length === 0 && (
                    <p>No examinations available.</p>
                )}
            </div>
        </div>
    );
};

export default Exams;