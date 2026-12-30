import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    BookOpen,
    ClipboardList,
    LogOut
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const links = [
        {
            name: "Dashboard",
            path: "/admin/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Teachers",
            path: "/admin/teachers",
            icon: Users
        },
        {
            name: "Students",
            path: "/admin/students",
            icon: GraduationCap
        },
        {
            name: "Question Bank",
            path: "/admin/questions",
            icon: BookOpen
        },
        {
            name: "Examinations",
            path: "/admin/exams",
            icon: ClipboardList
        }
    ];

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <aside className="sidebar">
            <h2>Exam Portal</h2>

            <div className="sidebar-links">
                {links.map(({ name, path, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        <Icon size={20} />
                        {name}
                    </NavLink>
                ))}
            </div>

            <button className="logout-btn" onClick={handleLogout}>
                <LogOut size={20} />
                Logout
            </button>
        </aside>
    );
};

export default Sidebar;