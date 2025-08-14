import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import UserNavbar from "./UserNavbar";

const UserLanding = () => {
  const navigate = useNavigate();

  // Example job data (replace with API data later)
  const jobs = [
    { title: "Frontend Developer", company: "TechCorp", location: "Remote" },
    { title: "UI/UX Designer", company: "Designify", location: "New York" },
    {
      title: "Backend Engineer",
      company: "CodeWorks",
      location: "San Francisco",
    },
  ];

  return (
    <div className="relative w-screen min-h-screen bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 flex flex-col overflow-hidden">
      {/* Navbar */}
      <UserNavbar />

      {/* Floating Background Shapes */}
      <motion.div
        className="absolute w-72 h-72 bg-indigo-300 rounded-full blur-3xl opacity-30"
        animate={{ y: [0, 50, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        style={{ top: "15%", left: "-10%" }}
      />
      <motion.div
        className="absolute w-80 h-80 bg-blue-300 rounded-full blur-3xl opacity-30"
        animate={{ y: [0, -50, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        style={{ bottom: "10%", right: "-15%" }}
      />

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center flex-grow text-white text-center px-6 z-10">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg"
        >
          Welcome Back, <span className="text-yellow-300">User!</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-md"
        >
          Discover top job opportunities curated just for you. Your career
          journey starts here.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => navigate("/find-jobs")}
            className="px-6 py-3 bg-yellow-400 text-blue-900 font-semibold rounded-lg shadow-lg hover:bg-yellow-300 transition"
          >
            🔍 Find Jobs
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
          >
            👤 View Profile
          </button>
        </motion.div>
      </div>

      {/* Job Preview Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="bg-white shadow-lg rounded-t-3xl px-8 py-10 mt-auto z-10"
      >
        <h2 className="text-2xl font-bold text-blue-700 mb-6">
          Latest Jobs for You
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-5 bg-blue-50 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold text-blue-800">
                {job.title}
              </h3>
              <p className="text-sm text-gray-600">{job.company}</p>
              <p className="text-sm text-gray-500">{job.location}</p>
              <button
                onClick={() => navigate(`/job/${index}`)}
                className="mt-3 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition"
              >
                Apply Now
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default UserLanding;
