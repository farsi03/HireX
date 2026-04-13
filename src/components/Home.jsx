
import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="hero">

      {/* LEFT SIDE */}
      <div className="hero-left">
        <h1 className="title">HireX Job Portal</h1>

        <p className="tagline">
          Find your dream job easily
        </p>

        <p className="desc">
          Explore thousands of job opportunities from top companies.
          Apply, track and get hired faster with HireX.
        </p>

        <div className="buttons">
          <button
            className="btn register"
            onClick={() => navigate("/register")}
          >
            Register
          </button>

          <button
            className="btn login"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>

            {/* RIGHT SIDE */}
            <div className="hero-right">
              <img
                src="https://cdni.iconscout.com/illustration/premium/thumb/job-search-4481925-3723270.png"
                alt="Job Portal"
              />
            </div>
          </div>
        );
      }
      
      export default Home;