import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";

import AdminLayout from "./layouts/AdminLayout";
import TeacherLayout from "./layouts/TeacherLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import AdminDashboard from "./pages/admin/Dashboard";
import Teachers from "./pages/admin/Teachers";
import Students from "./pages/admin/Students";
import AdminQuestions from "./pages/admin/Questions";
import AdminExams from "./pages/admin/Exams";
import AdminCreateExam from "./pages/admin/CreateExam";

import TeacherDashboard from "./pages/teacher/Dashboard";
import TeacherQuestions from "./pages/teacher/Questions";
import TeacherExams from "./pages/teacher/Exams";
import TeacherCreateExam from "./pages/teacher/CreateExam";

import "./styles/admin.css";
import "./styles/teacher.css";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" />} />

                <Route path="/login" element={<Login />} />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="teachers" element={<Teachers />} />
                    <Route path="students" element={<Students />} />
                    <Route path="questions" element={<AdminQuestions />} />
                    <Route path="exams" element={<AdminExams />} />
                    <Route path="create-exam" element={<AdminCreateExam />} />
                </Route>

                <Route
                    path="/teacher"
                    element={
                        <ProtectedRoute role="teacher">
                            <TeacherLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path="dashboard" element={<TeacherDashboard />} />
                    <Route path="questions" element={<TeacherQuestions />} />
                    <Route path="exams" element={<TeacherExams />} />
                    <Route path="create-exam" element={<TeacherCreateExam />} />
                </Route>

                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;