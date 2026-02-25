import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ user, setUser }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="logo-section">
        <h1 className="logo" onClick={() => navigate("/")}>
          EduStream
        </h1>
      </div>

      <div className="nav-links">

        <Link to="/">Home</Link>
        <Link to="/webinars">Webinars</Link>
        <Link to="/past-webinars">Past Webinars</Link>

        {user && user.role === "user" && (
          <Link to="/dashboard">My Dashboard</Link>
        )}

        {user && user.role === "admin" && (
          <Link to="/admin">Admin Panel</Link>
        )}

        {!user ? (
          <>
            <Link to="/login" className="auth-btn login-btn">
              Login
            </Link>
            <Link to="/signup" className="auth-btn signup-btn">
              Sign Up
            </Link>
          </>
        ) : (
          <div className="user-section">
            <span className="user-email">
              {user.email} ({user.role})
            </span>
            <button
              onClick={handleLogout}
              className="logout-btn"
            >
              Logout
            </button>
          </div>
        )}

      </div>
    </nav>
  );
}