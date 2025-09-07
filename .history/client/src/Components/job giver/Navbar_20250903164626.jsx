import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Context } from "../../Context";

const Navbar = () => {
  const { company } = useContext(Context);

  return (
    <nav className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg px-8 py-4 flex items-center justify-between text-white">
      {/* Logo / Title */}
      <div className="text-2xl font-bold tracking-wide">EventEase Company</div>

      {/* Links */}
      <div className="flex gap-6 text-lg font-medium">
        <Link
          to={`/compProfile/${company._id}`}
          className="hover:text-yellow-300 transition duration-200"
        >
          Profile
        </Link>
        <Link
          to={`/yourJobs/${company._id}`}
          className="hover:text-yellow-300 transition duration-200"
        >
          Your Jobs
        </Link>
        <Link
          to={`/create-job/${company._id}`}
          className="hover:text-yellow-300 transition duration-200"
        >
          Create Job
        </Link>
        <Link
          to={`/applied/${company._id}`}
          className="hover:text-yellow-300 transition duration-200"
        >
          Applied Users
        </Link>
        <Link
          to="/logout"
          className="bg-yellow-400 text-black px-4 py-1.5 rounded-lg font-semibold shadow-md hover:bg-yellow-500 transition duration-200"
        >
          Logout
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
