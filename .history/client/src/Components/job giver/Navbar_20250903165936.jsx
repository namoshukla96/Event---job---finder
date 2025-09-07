import React, { useContext, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Context } from "../../Context";

const Navbar = () => {
  const { company } = useContext(Context);
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Check if a link is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="w-full bg-gradient-to-r from-blue-800 via-indigo-800 to-purple-800 shadow-xl px-6 py-4 flex items-center justify-between text-white relative">
      {/* Logo / Title */}
      <Link
        to="/"
        className="text-2xl font-bold tracking-wide flex items-center group"
      >
        <span className="text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
          Talent
        </span>
        <span className="text-white group-hover:text-gray-200 transition-colors duration-300">
          Hub
        </span>
        <span className="ml-2 text-xs bg-cyan-600 text-white px-2 py-1 rounded-full">
          Company
        </span>
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex flex-col justify-center items-center w-10 h-10 text-white focus:outline-none"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span
          className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
            isMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"
          }`}
        ></span>
        <span
          className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-1.5 ${
            isMenuOpen ? "opacity-0" : "opacity-100"
          }`}
        ></span>
        <span
          className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
            isMenuOpen ? "-rotate-45 -translate-y-1" : "translate-y-0.5"
          }`}
        ></span>
      </button>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-6 text-lg font-medium items-center">
        <Link
          to={`/compProfile/${company._id}`}
          className={`px-3 py-2 rounded-lg transition-all duration-300 flex items-center ${
            isActive(`/compProfile/${company._id}`)
              ? "bg-cyan-700 text-white shadow-md"
              : "hover:bg-blue-700 hover:text-cyan-300"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          Profile
        </Link>
        <Link
          to={`/yourJobs/${company._id}`}
          className={`px-3 py-2 rounded-lg transition-all duration-300 flex items-center ${
            isActive(`/yourJobs/${company._id}`)
              ? "bg-cyan-700 text-white shadow-md"
              : "hover:bg-blue-700 hover:text-cyan-300"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          Your Jobs
        </Link>
        <Link
          to={`/create-job/${company._id}`}
          className={`px-3 py-2 rounded-lg transition-all duration-300 flex items-center ${
            isActive(`/create-job/${company._id}`)
              ? "bg-cyan-700 text-white shadow-md"
              : "hover:bg-blue-700 hover:text-cyan-300"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Create Job
        </Link>
        <Link
          to={`/applied/${company._id}`}
          className={`px-3 py-2 rounded-lg transition-all duration-300 flex items-center ${
            isActive(`/applied/${company._id}`)
              ? "bg-cyan-700 text-white shadow-md"
              : "hover:bg-blue-700 hover:text-cyan-300"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          Applications
        </Link>
        <Link
          to="/logout"
          className="px-4 py-2 bg-cyan-500 text-white rounded-lg font-semibold shadow-md hover:bg-cyan-400 transition-all duration-300 flex items-center transform hover:-translate-y-0.5"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          Logout
        </Link>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-gradient-to-b from-blue-800 to-indigo-900 shadow-xl z-50 transition-all duration-300 ease-in-out ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col py-4 px-6 space-y-4">
          <Link
            to={`/compProfile/${company._id}`}
            className={`px-4 py-3 rounded-lg transition-all duration-300 flex items-center ${
              isActive(`/compProfile/${company._id}`)
                ? "bg-cyan-700 text-white shadow-md"
                : "hover:bg-blue-700 hover:text-cyan-300"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            Profile
          </Link>
          <Link
            to={`/yourJobs/${company._id}`}
            className={`px-4 py-3 rounded-lg transition-all duration-300 flex items-center ${
              isActive(`/yourJobs/${company._id}`)
                ? "bg-cyan-700 text-white shadow-md"
                : "hover:bg-blue-700 hover:text-cyan-300"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Your Jobs
          </Link>
          <Link
            to={`/createJob/${company._id}`}
            className={`px-4 py-3 rounded-lg transition-all duration-300 flex items-center ${
              isActive(`/create-job/${company._id}`)
                ? "bg-cyan-700 text-white shadow-md"
                : "hover:bg-blue-700 hover:text-cyan-300"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Create Job
          </Link>
          <Link
            to={`/applied/${company._id}`}
            className={`px-4 py-3 rounded-lg transition-all duration-300 flex items-center ${
              isActive(`/applied/${company._id}`)
                ? "bg-cyan-700 text-white shadow-md"
                : "hover:bg-blue-700 hover:text-cyan-300"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            Applications
          </Link>
          <Link
            to="/logout"
            className="px-4 py-3 bg-cyan-500 text-white rounded-lg font-semibold shadow-md hover:bg-cyan-400 transition-all duration-300 flex items-center justify-center mt-4"
            onClick={() => setIsMenuOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Logout
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
