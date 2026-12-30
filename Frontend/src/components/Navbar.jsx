import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user } = useAuth();

    return (
        <header className="navbar">
            <h3>Admin Portal</h3>

            <div className="profile">
                <strong>{user?.name}</strong>
                <span>{user?.role}</span>
            </div>
        </header>
    );
};

export default Navbar;