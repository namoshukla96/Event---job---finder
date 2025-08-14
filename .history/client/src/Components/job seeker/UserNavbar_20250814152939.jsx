import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Context } from "../../Context";

const UserNavbar = () => (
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
    <div style={{ fontWeight: 700, fontSize: "1.3rem" }}>EventEase Company</div>
    <div>
      <Link to="/your-jobs" style={navLinkStyle}>
        Your Jobs
      </Link>
      <Link to="/allJobs" style={navLinkStyle}>
        All Jobs
      </Link>
      <Link to={`/userApplied/${user._id}`} style={navLinkStyle}>
        Applied Jobs
      </Link>
      <Link to={`/userprofile/${user._id}`} style={navLinkStyle}>
        Profile
      </Link>
      <Link to="/logout" style={navLinkStyle}>
        Logout
      </Link>
    </div>
  </nav>
);
const { user } = useContext(Context);
const navLinkStyle = {
  color: "#fff",
  textDecoration: "none",
  margin: "0 16px",
  fontWeight: 500,
  fontSize: "1rem",
};

export default UserNavbar;
