import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: email,   // using email as username
        password: password,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      // ✅ correct key
      localStorage.setItem("admin", "true");

      alert("Login successful ✅");

      navigate("/admin");
    } else {
      alert(data.message || "Login failed ❌");
    }

  } catch (err) {
    console.log(err);
    alert("Server error ❌");
  }
};

  return (
    <div className="auth-container">
      <div className="auth-card">

        {/* LEFT */}
        <div className="auth-left">
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="auth-btn login-btn" onClick={handleLogin}>
            Login
          </button>

          <p>
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </div>

        {/* RIGHT */}
        <div className="auth-right">
          <img
            src="https://i.pinimg.com/1200x/2e/94/a6/2e94a624b7e24ee937d1673e26b68964.jpg"
            alt="login"
          />
        </div>

      </div>
    </div>
  );
}

export default Login;