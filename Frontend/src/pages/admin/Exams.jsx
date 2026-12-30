import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const Exams = () => {
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchExams();
    }, []);

    const fetchExams = async () => {
        try {
            const response = await api.get("/exams");
            setExams(response.data.exams || response.data);
        } catch (error) {
            console.error("Error fetching exams:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-page">
            <div className="page-header">
                <h2>Manage Exams</h2>

                <button
                    className="primary-btn"
                    onClick={() => navigate("/admin/create-exam")}
                >
                    + Create Exam
                </button>
            </div>

            {loading ? (
                <p>Loading exams...</p>
            ) : exams.length === 0 ? (
                <p>No exams available.</p>
            ) : (
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Exam Title</th>
                            <th>Duration</th>
                            <th>Total Marks</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {exams.map((exam) => (
                            <tr key={exam._id}>
                                <td>{exam.title}</td>
                                <td>{exam.duration} minutes</td>
                                <td>{exam.totalMarks}</td>
                                <td>{exam.status || "Scheduled"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default Exams;