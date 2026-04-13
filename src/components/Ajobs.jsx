import React,{useEffect,useState} from "react";

function Ajobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
   fetch("http://localhost:8080/api/jobs")
      .then(res=> res.json())
      .then(data => setJobs(data))
      .catch(err => console.error(err));
      },[]);

  return (
    <div
      style={{
        padding: "30px",
        background: "linear-gradient(135deg, #e0f2fe, #f0fdf4)",
        minHeight: "100vh"
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "25px",
          fontWeight: "bold"
        }}
      >
        Applied Jobs
      </h2>

      {jobs.map((job) => (
        <div
          key={job.id}
          style={{
            background: "#fff",
            padding: "20px",
            margin: "15px auto",
            width: "60%",
            borderRadius: "12px",
            boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
            transition: "0.3s",
            textAlign: "center"
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.03)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
        >
          <h3>{job.title}</h3>
          <p>{job.company}</p>
          <p>
  Status:{" "}
  <b
    style={{
      color:
        job.status === "Pending"
          ? "#f59e0b"   // orange
          : job.status === "Selected"
          ? "#22c55e"   // green
          : "#ef4444"   // red
    }}
  >
    {job.status}
  </b>
</p>
        </div>
      ))}
    </div>
  );
}

export default Ajobs;