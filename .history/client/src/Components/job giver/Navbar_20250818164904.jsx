import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        background: "#4f8cff",
        padding: "12px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: "1.3rem" }}>
        EventEase Company
      </div>
      <div>
        <Link to="/profile" style={navLinkStyle}>
          Profile
        </Link>
        <Link to="/your-jobs" style={navLinkStyle}>
          Your Jobs
        </Link>
        <Link to="/create-job" style={navLinkStyle}>
          Create Job
        </Link>
        <Link to="/applied/:id" style={navLinkStyle}>
          Applied Users
        </Link>
        <Link to="/logout" style={navLinkStyle}>
          Logout
        </Link>
      </div>
    </nav>
  );
};

const navLinkStyle = {
  color: "#fff",
  textDecoration: "none",
  margin: "0 16px",
  fontWeight: 500,
  fontSize: "1rem",
};

export default Navbar;
