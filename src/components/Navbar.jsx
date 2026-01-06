import "./Navbar.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo */}
                <div className="navbar-logo">
                    <div className="logo-icon">E</div>
                    <span className="logo-text">EventDoor</span>
                </div>

                {/* Nav Links */}
                <ul className="navbar-links">
                    <li className="active">Home</li>
                    <li>About</li>
                    <li>Features</li>
                    <li>Vendors</li>
                    <li>Contact</li>
                </ul>

                {/* Auth Buttons */}
                <div className="navbar-actions">
                    <button className="login-btn" onClick={() => navigate("/auth")}>Login</button>
                    <button className="signup-btn" onClick={() => navigate("/auth")}>Sign Up</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
