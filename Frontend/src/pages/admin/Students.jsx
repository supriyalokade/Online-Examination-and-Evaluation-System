import { useEffect, useState } from "react";
import API from "../../services/api";

const Students = () => {
    const [students, setStudents] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const { data } = await API.get("/admin/students");
                setStudents(data.students || data);
            } catch (error) {
                setError("Unable to load students");
            }
        };

        fetchStudents();
    }, []);

    return (
        <div>
            <h1>Student Management</h1>

            {error && <p className="error">{error}</p>}

            <div className="panel">
                <h2>Registered Students</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                        </tr>
                    </thead>

                    <tbody>
                        {students.map((student) => (
                            <tr key={student._id}>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {!error && students.length === 0 && (
                    <p>No students found.</p>
                )}
            </div>
        </div>
    );
};

export default Students;