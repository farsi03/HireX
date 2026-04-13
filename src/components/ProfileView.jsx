import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

function ProfileView() {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem("studentProfile");
    if (data) {
      setProfile(JSON.parse(data));
    }
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #e0f2fe, #f0fdf4)"
      }}
    >
      <Paper sx={{ p: 4, width: 400, borderRadius: 3 }} elevation={5}>
        <Typography variant="h5" align="center" fontWeight="bold" mb={2}>
          My Profile
        </Typography>

        {profile ? (
          <>
            <Typography><b>Name:</b> {profile.name}</Typography>
            <Typography><b>Email:</b> {profile.email}</Typography>
            <Typography><b>Phone:</b> {profile.phone}</Typography>
            <Typography><b>Department:</b> {profile.department}</Typography>
            <Typography><b>CGPA:</b> {profile.cgpa}</Typography>
            <Typography><b>Skills:</b> {profile.skills}</Typography>

            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2 }}
              onClick={() => navigate("/profile")}
            >
              Edit Profile
            </Button>
          </>
        ) : (
          <>
            <Typography align="center" mb={2}>
              No profile found
            </Typography>

            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/profile")}
            >
              Create Profile
            </Button>
          </>
        )}
      </Paper>
    </Box>
  );
}

export default ProfileView;