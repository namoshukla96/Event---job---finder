import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Context } from "../../Context";
import { motion } from "framer-motion";

const UserNavbar = () => {
  const { user } = useContext(Context);

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-blue-950 shadow-md px-6 py-3 flex justify-between items-center  text-white"
    >
      {/* Logo / Brand */}
      <Link
        to="/"
        className="text-xl text-white font-bold tracking-wide hover:text-zinc-800 transition-colors"
      >
        EventEase Company
      </Link>

      {/* Links */}
      <div className="flex space-x-6 text-white">
        <NavLink to="/your-jobs">Your Jobs</NavLink>
        <NavLink to="/allJobs">All Jobs</NavLink>
        <NavLink to={`/userApplied/${user?._id}`}>Applied Jobs</NavLink>
        <NavLink to={`/userprofile/${user?._id}`}>Profile</NavLink>
        <NavLink to="/logout">Logout</NavLink>
      </div>
    </motion.nav>
  );
};

// Reusable NavLink component
const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="relative text-white font-medium transition-all duration-300 
               hover:text-black-200 after:absolute after:bottom-0 after:left-0 
               after:w-0 after:h-[2px] after:bg-yellow-200 hover:after:w-full 
               after:transition-all after:duration-300"
  >
    {children}
  </Link>
);

export default UserNavbar;
