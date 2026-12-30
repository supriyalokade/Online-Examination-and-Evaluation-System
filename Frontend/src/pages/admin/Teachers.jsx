import { useEffect, useState } from "react";
import API from "../../services/api";

const Teachers = () => {
    const [teachers, setTeachers] = useState([]);
    const [message, setMessage] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const fetchTeachers = async () => {
        try {
            const { data } = await API.get("/admin/teachers");
            setTeachers(data.teachers || data);
        } catch (error) {
            setMessage("Unable to load teachers");
        }
    };

    useEffect(() => {
        fetchTeachers();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/admin/teachers", form);

            setMessage("Teacher created successfully");

            setForm({
                name: "",
                email: "",
                password: ""
            });

            fetchTeachers();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Error creating teacher"
            );
        }
    };

    return (
        <div>
            <h1>Teacher Management</h1>

            {message && <p>{message}</p>}

            <form className="panel" onSubmit={handleSubmit}>
                <h2>Add Teacher</h2>

                <input
                    name="name"
                    placeholder="Teacher name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Create Teacher</button>
            </form>

            <div className="panel">
                <h2>Teacher List</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                        </tr>
                    </thead>

                    <tbody>
                        {teachers.map((teacher) => (
                            <tr key={teacher._id}>
                                <td>{teacher.name}</td>
                                <td>{teacher.email}</td>
                                <td>{teacher.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Teachers;