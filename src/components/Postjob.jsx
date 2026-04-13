import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Postjob.css";

function Postjob() {
const navigate = useNavigate();

// ✅ Single state object
const [job, setJob] = useState({
title: "",
company: "",
salary: ""
});

// ✅ Handle input change
const handleChange = (e) => {
setJob({
...job,
[e.target.name]: e.target.value
});
};

// ✅ Handle form submit (API call here)
const handleSubmit = async (e) => {
e.preventDefault();

try {
  const res = await fetch("http://localhost:5000/api/jobs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(job)
  });

  const data = await res.json();
  console.log(data);

  alert("Job Posted Successfully!");

  // redirect to admin dashboard
  navigate("/admin");

} catch (err) {
  console.error(err);
  alert("Error posting job");
}

};

return (
<div className="postjob-container">
<div className="postjob-card">
<h2>Post a Job</h2>

    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="title"
        placeholder="Job Title"
        value={job.title}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="company"
        placeholder="Company Name"
        value={job.company}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="salary"
        placeholder="Salary"
        value={job.salary}
        onChange={handleChange}
        required
      />

      <button type="submit">Post Job</button>

    </form>
  </div>
</div>

);
}

export default Postjob;