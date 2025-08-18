import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Context } from "../../Context";

const Navbar = () => {
  const { company } = useContext(Context);
  return (
    <>
      <div style={{ fontWeight: 700, fontSize: "1.3rem" }}>
        EventEase Company
      </div>
      <div>
        <Link to={`/profile/${company._id} `}>Profile</Link>
        <Link to={`/your-jobs/${company._id} `}>Your Jobs</Link>
        <Link to={`/create-job/${company._id} `}>Create Job</Link>
        <Link to={`/applied/${company._id} `}>Applied Users</Link>
        <Link to="/logout">Logout</Link>
      </div>
    </>
  );
};

export default Navbar;
