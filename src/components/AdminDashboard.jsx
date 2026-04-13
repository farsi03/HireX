import "./AdminDashboard.css";
import {useEffect,useState} from "react";
import { Link,useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/login");
  };
const [stats,setStats] = useState({
  users: 0,
  jobs: 0,
  applications: 0
});
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/stats");
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };
    fetchStats();
  }, []);

  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <div className="sidebar">
            <h2>HireX</h2>
            <p className="subtitle">Placement Job Portal</p>
        
          <Link to="/manageusers" className="menu-item">
            Manage Users
          </Link>
          <Link to="/applicants" className="menu-item">
            Applicants
          </Link>
          <Link to="/post-jobs" className="menu-item">
            Post Jobs
          </Link>
          <Link to="/" className="menu-item" onClick={()=>localStorage.removeItem("admin")}>
            Logout
          </Link>
      </div>

    

        {/* Dashboard Content */}
        <div className="content">
          <h1>Admin Dashboard</h1>

          <div className="cards">
            <div className="card">
              <h3>Total Users</h3>
              <p className="users">{stats.users}</p>
            </div>
            <div className="card">
              <h3>Total Jobs</h3>
              <p className="jobs">{stats.jobs}</p>
            </div>
            <div className="card">
              <h3>Total Applications</h3>
              <p className="applications">{stats.applications}</p>
            </div>
          </div>
        </div>
      </div>
  );
}

export default AdminDashboard;