import React, { useState, useEffect } from "react";
import { Box, TextField, Typography, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

function StudentProfile() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    cgpa: "",
    skills: "",
  });

  // ✅ Load existing profile (EDIT MODE)
  useEffect(() => {
    const data = localStorage.getItem("studentProfile");
    if (data) {
      setForm(JSON.parse(data));
    }
  }, []);

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Handle submit (Save + Navigate)
  const handleSubmit = () => {
    if (!form.name || !form.email) {
      alert("Please fill required fields");
      return;
    }

    localStorage.setItem("studentProfile", JSON.stringify(form));
    navigate("/profileview"); // go back to profile view
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #e0f2fe, #f0fdf4)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: 400,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h5"
          align="center"
          fontWeight="bold"
          mb={2}
        >
          Student Profile
        </Typography>

        <TextField
          fullWidth
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          label="Phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          label="Department"
          name="department"
          value={form.department}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          label="CGPA"
          name="cgpa"
          value={form.cgpa}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          label="Skills"
          name="skills"
          value={form.skills}
          onChange={handleChange}
          margin="normal"
        />

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 2,
            background: "linear-gradient(135deg, #27ae60, #2ecc71)",
            transition: "0.3s",
            "&:hover": {
              transform: "scale(1.05)",
            },
          }}
          onClick={handleSubmit}
        >
          Save Profile
        </Button>
      </Paper>
    </Box>
  );
}

export default StudentProfile;