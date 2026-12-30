import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
    LayoutDashboard,
    FileQuestion,
    ClipboardList,
    PlusCircle,
    LogOut,
    X,
} from "lucide-react";

const TeacherSidebar = ({ isOpen, onClose }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        onClose?.();
        navigate("/login", { replace: true });
    };

    return (
        <aside
            className={`teacher-sidebar ${isOpen ? "open" : ""}`}
        >
            <div className="teacher-sidebar-header">
                <h2>Teacher Portal</h2>

                <button
                    className="teacher-close-btn"
                    onClick={onClose}
                    aria-label="Close menu"
                >
                    <X size={24} />
                </button>
            </div>

            <nav>
                <NavLink
                    to="/teacher/dashboard"
                    onClick={onClose}
                >
                    <LayoutDashboard size={20} />
                    Dashboard
                </NavLink>

                <NavLink
                    to="/teacher/questions"
                    onClick={onClose}
                >
                    <FileQuestion size={20} />
                    Question Bank
                </NavLink>

                <NavLink
                    to="/teacher/exams"
                    onClick={onClose}
                >
                    <ClipboardList size={20} />
                    My Exams
                </NavLink>

                <NavLink
                    to="/teacher/create-exam"
                    onClick={onClose}
                >
                    <PlusCircle size={20} />
                    Create Exam
                </NavLink>
            </nav>

            <button
                className="teacher-logout-btn"
                onClick={handleLogout}
            >
                <LogOut size={20} />
                Logout
            </button>
        </aside>
    );
};

export default TeacherSidebar;