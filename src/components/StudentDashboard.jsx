import React from "react";
import "./AdminDashboard.css"; // reuse same CSS
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>HireX</h2>
        <p className="subtitle">Placement Job Portal</p>
        <li onClick={()=>navigate("/profileview")}
        style={{cursor:"pointer",listStyle:"none"}}>My Profile</li>
        <Link to="/jobs" className="menu-item">View Jobs</Link>
        <Link to="/applied-jobs" className="menu-item">My Applications</Link>
        <Link to="/" className="menu-item">Logout</Link>
      </div>

     

        {/* CONTENT */}
        <div className="content">
          <h1>Student Dashboard 🎓</h1>

          <div className="card-container">

            <div className="card">
              <h3>Available Jobs</h3>
              <p>12</p>
            </div>

            <div className="card">
              <h3>Applied Jobs</h3>
              <p>5</p>
            </div>

            <div className="card">
              <h3>Shortlisted</h3>
              <p>2</p>
            </div>
          </div>
      </div>
    </div>
  );

}

export default StudentDashboard;