import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import UserNavbar from "./UserNavbar";

const UserLanding = () => {
  const navigate = useNavigate();

  // Example job data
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
    <div className="relative w-screen min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 flex flex-col overflow-hidden">
      {/* Navbar */}
      <UserNavbar />

      {/* Floating Blurred Circles */}
      <motion.div
        className="absolute w-96 h-96 bg-indigo-300 rounded-full blur-3xl opacity-20"
        animate={{ y: [0, 50, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
        style={{ top: "15%", left: "-10%" }}
      />
      <motion.div
        className="absolute w-96 h-96 bg-blue-300 rounded-full blur-3xl opacity-20"
        animate={{ y: [0, -50, 0] }}
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
        style={{ bottom: "10%", right: "-15%" }}
      />

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center flex-grow text-white text-center px-6 z-10">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-xl"
        >
          Welcome Back, <span className="text-yellow-300">User!</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-lg"
        >
          Discover top job opportunities curated just for you. Your career
          journey starts now.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/find-jobs")}
            className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-yellow-300 text-blue-900 font-bold rounded-full shadow-lg hover:shadow-xl transition"
          >
            🔍 Find Jobs
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/profile")}
            className="px-8 py-3 bg-white text-blue-700 font-bold rounded-full shadow-lg hover:shadow-xl transition"
          >
            👤 View Profile
          </motion.button>
        </motion.div>
      </div>

      {/* Job Preview Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="backdrop-blur-xl bg-white/30 border border-white/20 shadow-lg rounded-t-3xl px-8 py-10 mt-auto z-10"
      >
        <h2 className="text-2xl font-bold text-white mb-6 drop-shadow-lg">
          ✨ Latest Jobs for You
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="p-5 bg-white/60 backdrop-blur-md rounded-xl shadow-lg hover:shadow-xl transition border border-white/30"
            >
              <h3 className="text-lg font-semibold text-blue-900">
                {job.title}
              </h3>
              <p className="text-sm text-gray-700">{job.company}</p>
              <p className="text-sm text-gray-500">{job.location}</p>
              <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={() => navigate(`/job/${index}`)}
                className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition"
              >
                Apply Now
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default UserLanding;
