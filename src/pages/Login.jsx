import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  // Auto-login if already stored
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser.isLoggedIn) {
      setUser(storedUser);
      if (storedUser.role === "admin") navigate("/admin");
      else navigate("/dashboard");
    }
  }, [navigate, setUser]);

  const handleLogin = () => {
    if (!email.trim()) {
      alert("Please enter your email");
      return;
    }

    const userData = { 
      email, 
      role,
      isLoggedIn: true 
    };

    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);

    if (role === "admin") navigate("/admin");
    else navigate("/dashboard");
  };

  return (
    <div style={{ padding: "80px" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <select 
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}