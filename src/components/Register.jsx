import React from "react";
import { useState } from "react";
import axios from "axios";
import {Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();
  const[name,setName] = useState("");
  const[email,setEmail] = useState("");
  const[password,setPassword] = useState("");
  const[phone,setPhone] = useState("");

  const handleRegister = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/register",
      {
        name,
        email,
        password,
        phone
      }
    );

    console.log(res.data);
    alert("Registered successfully ✅");

    navigate("/login"); // better redirect

  } catch (err) {
    console.error(err);
    alert("Registration failed ❌");
  }
};

  return (
    <div className="auth-container">
      <div className="auth-card">

        {/* LEFT SIDE (FORM) */}
        <form className="auth-left"
        onSubmit={handleRegister}
        >
          <h2>Register</h2>

          <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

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

<input
  type="text"
  placeholder="Phone"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
/>

          <button className="auth-btn" type="submit">
            Register
          </button>

          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>

        {/* RIGHT SIDE (IMAGE) */}
        <div className="auth-right">
          <img src="https://i.pinimg.com/736x/97/90/0e/97900e4933bf90e9e88b34ebe45af0ed.jpg" alt="register" />
        </div>

      </div>
    </div>
  );
}

export default Register;