import "./AdminDashboard.css"
import { Link,useNavigate,useParams } from "react-router-dom";
import { useState,useEffect } from "react";
import axios from "axios";

function Applicants() {
  const [applicants, setApplicants] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { jobId } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:8080/api/applicants`)
      .then(response => response.data)
      .then(data => {
        console.log(data);
        setApplicants(data);
      })
      .catch(err => {
        console.error(err);
      });
  }, []);

const handleAccept = async (id) => {
  try {
    await axios.put(`http://localhost:5000/api/application/${id}`, {
      status: "Accepted",
    });

    // refresh
    setApplicants((prev) =>
      prev.map((app) =>
        app._id === id ? { ...app, status: "Accepted" } : app
      )
    );
  } catch (err) {
    console.log(err);
  }
};

const handleReject = async (id) => {
  try {
    await axios.put(`http://localhost:5000/api/application/${id}`, {
      status: "Rejected",
    });

    // refresh
    setApplicants((prev) =>
      prev.map((app) =>
        app._id === id ? { ...app, status: "Rejected" } : app
      )
    );
  } catch (err) {
    console.log(err);
  }
};

  const filteredApplicants = applicants.filter(app =>
    app.user?.name.toLowerCase().includes(search.toLowerCase()) ||
    app.user?.email.toLowerCase().includes(search.toLowerCase()) ||
    app.user?.job.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>HireX</h2>
        <p className="subtitle">Placement Job Portal</p>
        
        <Link className="menu-item" to="/manageusers">
          Manage Users
        </Link>
        <Link className="menu-item" to="/applicants">
          Applicants
        </Link>
        <Link className="menu-item" to="/post-jobs">
          Post Jobs
        </Link>
        <Link className="menu-item" to="/admin">
          Logout
        </Link>
      </div>
      {/* Main Content */}
      <div className="main">
        {/* Top bar */}
        <div className="topbar">
          <input className="search" placeholder="Search applicant..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
             />
          <div className="top-right">
           
            </div>
          </div>
        <div className="content">
          <h1>Applicants</h1>
          <div className="table-card">
            <table className="app-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Job</th>
                  <th>Resume</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplicants.map((app, index) => (
                  <tr key={index}>
                    <td>{app.user?.name}</td>
                    <td>{app.user?.email}</td>
                    <td>{app.user?.job}</td>
                    <td>
                      <button className="resume-btn">View</button>
                    </td>
                    <td>
                      <span className={`status ${app.status.toLowerCase()}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <button className="accept-btn" onClick={()=>handleAccept(app._id)}>Accept</button>
                      <button className="reject-btn" onClick={()=>handleReject(app._id)}>Reject</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Applicants;