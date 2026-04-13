import React, { useState } from "react";

function JobListing() {

  const jobs = [
    { company: "TCS", role: "Software Developer", location: "Kochi", salary: "6 LPA" },
    { company: "Infosys", role: "Frontend Developer", location: "Bangalore", salary: "5 LPA" },
    { company: "Wipro", role: "Data Analyst", location: "Hyderabad", salary: "4.5 LPA" },
    { company: "Accenture", role: "Backend Developer", location: "Chennai", salary: "6.5 LPA" }
  ];

  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter(job =>
    job.company.toLowerCase().includes(search.toLowerCase())
  );
const [appliedJobs, setAppliedJobs] = useState([]);
const handleApply = (index) => {
  if (!appliedJobs.includes(index)) {
    setAppliedJobs([...appliedJobs, index]);
  }
};

const styles = `
.apply-btn {
  margin-top: 10px;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  color: white;
  background: linear-gradient(135deg, #27ae60, #2ecc71);
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
}

.apply-btn:hover {
  transform: scale(1.08);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.apply-btn:active {
  transform: scale(0.95);
}

.applied {
  background: #9ca3af;
}

@keyframes pop {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.animate {
  animation: pop 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55);
}
`;
  return (
    <div>
      <div
      style={{
        height: "60px",
        backgroundColor: "#1e3c72",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px"
      }}>
        <style>{styles}</style>
        <h2>HireX Placement Portal</h2>
      </div>
      <div>

        <h1>Job Listings</h1>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            marginTop: "10px",
            marginBottom: "20px"
          }}
        />

        {/* Job Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "20px"
        }}>

          {filteredJobs.map((job, index) => (
            <div key={index} style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}>

              <h3>{job.company}</h3>
              <p><b>Role:</b> {job.role}</p>
              <p><b>Location:</b> {job.location}</p>
              <p><b>Salary:</b> {job.salary}</p>

              <button 
                onClick={() => handleApply(index)}
                className={`apply-btn ${appliedJobs.includes(index) ? "applied animate" : ""}`}
                style={{
                transform: appliedJobs.includes(index) ? "scale(1.05)" : "scale(1)",
                marginTop: "10px",
                padding: "8px 15px",
                backgroundColor: appliedJobs.includes(index) ? "#9ca3af" : "#27ae60",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                transition: ".3s"
              }}>{appliedJobs.includes(index) ? "Applied" : "Apply"}
              </button>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default JobListing;