import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Context } from "../../Context";
import { motion } from "framer-motion";

const UserNavbar = () => {
  const { user, Userlogout } = useContext(Context);
  const navigate = useNavigate();

  const logout = async () => {
    await Userlogout();
    await navigate("/userLogin");
  };

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] 
                 px-6 py-4 flex justify-between items-center rounded-b-2xl"
    >
      {/* Logo / Brand */}
      <Link
        to="/userLanding"
        className="text-xl font-bold tracking-wide 
                   bg-gradient-to-r from-[#6c63ff] to-[#00bfa6] bg-clip-text text-transparent
                   hover:opacity-80 transition"
      >
        EventEase Company
      </Link>

      {/* Links */}
      <div className="flex space-x-6">
        <NavLink to="/allJobs">All Jobs</NavLink>
        <NavLink to={`/userApplied/${user?._id}`}>Applied Jobs</NavLink>
        <NavLink to={`/profile/${user?._id}`}>Profile</NavLink>
        <button
          className="relative px-4 py-2 rounded-xl text-[#333] font-medium
               bg-[#e0e5ec] shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
               hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] 
               transition duration-300 hover:text-[#6c63ff]"
          onClick={() => logout()}
        >
          Logout
        </button>
      </div>
    </motion.nav>
  );
};

// Reusable NavLink component with neumorphism + gradient hover
const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="relative px-4 py-2 rounded-xl text-[#333] font-medium
               bg-[#e0e5ec] shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
               hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] 
               transition duration-300 hover:text-[#6c63ff]"
  >
    {children}
  </Link>
);

export default UserNavbar;
