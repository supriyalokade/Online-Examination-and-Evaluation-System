import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import TeacherSidebar from "../components/TeacherSidebar";
import "../styles/teacher.css";

const TeacherLayout = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="teacher-layout">
            <TeacherSidebar
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            />

            {isOpen && (
                <div
                    className="teacher-overlay"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <main className="teacher-main">
                <div className="teacher-navbar">
                    <button
                        className="teacher-menu-btn"
                        onClick={() => setIsOpen(true)}
                        aria-label="Open menu"
                    >
                        <Menu size={24} />
                    </button>
                </div>

                <div className="teacher-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default TeacherLayout;