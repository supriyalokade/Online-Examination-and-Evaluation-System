import { useEffect, useState } from "react";
import API from "../../services/api";

const Dashboard = () => {
    const [stats, setStats] = useState({
        teachers: 0,
        students: 0,
        questions: 0,
        exams: 0
    });

    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const { data } = await API.get("/admin/dashboard");
                setStats(data);
            } catch (error) {
                setError("Unable to load dashboard");
            }
        };

        fetchDashboard();
    }, []);

    return (
        <div>
            <h1>Dashboard</h1>
            <p>Overview of the examination system</p>

            {error && <p className="error">{error}</p>}

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Total Teachers</h3>
                    <h2>{stats.teachers}</h2>
                </div>

                <div className="stat-card">
                    <h3>Total Students</h3>
                    <h2>{stats.students}</h2>
                </div>

                <div className="stat-card">
                    <h3>Total Questions</h3>
                    <h2>{stats.questions}</h2>
                </div>

                <div className="stat-card">
                    <h3>Total Exams</h3>
                    <h2>{stats.exams}</h2>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;