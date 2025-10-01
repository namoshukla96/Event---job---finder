import React, { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import UserNavbar from "./UserNavbar";
import { Context } from "../../Context";

const UserLanding = () => {
  const navigate = useNavigate();
  const { user, alljobs, applyJob, apply } = useContext(Context);

  return (
    <div className="relative w-screen min-h-screen bg-gradient-to-br from-blue-950 via-indigo-950 to-cyan-900 flex flex-col overflow-hidden">
      {/* Navbar */}
      <UserNavbar />

      {/* Floating Glow Shapes */}
      <motion.div
        className="absolute w-[28rem] h-[28rem] bg-indigo-400 rounded-full blur-3xl opacity-25"
        animate={{ y: [0, 60, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
        style={{ top: "15%", left: "-10%" }}
      />
      <motion.div
        className="absolute w-[28rem] h-[28rem] bg-cyan-400 rounded-full blur-3xl opacity-20"
        animate={{ y: [0, -60, 0] }}
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
        style={{ bottom: "10%", right: "-15%" }}
      />

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center flex-grow text-white text-center px-6 z-10">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight"
        >
          Welcome Back, <span className="text-yellow-300">{user.username}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-blue-100 leading-relaxed"
        >
          Find your dream job with personalized recommendations. Let’s take your
          career to the next level.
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
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/allJobs")}
            className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-yellow-300 text-blue-900 font-bold rounded-full shadow-lg hover:shadow-2xl transition-all"
          >
            🔍 Find Jobs
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/profile/${user._id}`)}
            className="px-8 py-3 bg-white text-blue-700 font-bold rounded-full shadow-lg hover:shadow-2xl transition-all"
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
        className="bg-gradient-to-b from-white/20 to-white/10 backdrop-blur-lg border-t border-white/20 shadow-lg rounded-t-3xl px-8 py-10 mt-auto z-10"
      >
        <h2 className="text-2xl font-bold text-white mb-6 drop-shadow-lg flex items-center gap-2">
          ✨ Latest Jobs for You
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {alljobs.map((job, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="p-5 bg-white/70 backdrop-blur-md rounded-xl shadow-lg hover:shadow-2xl transition border border-white/40"
            >
              <h3 className="text-lg font-semibold text-blue-900">
                {job?.jobName}
              </h3>
              <p className="text-sm text-gray-700">
                {job.company?.companyName}
              </p>
              <p className="text-sm text-gray-500">{job.location}</p>
              {/* <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => applyJob(job._id)}
                className={`mt-4 px-4 py-2 text-white text-sm font-medium rounded-lg shadow transition
                      ${
                        user?.appliedJobs?.includes(job._id)
                          ? "bg-gray-500 cursor-not-allowed"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                disabled={user?.appliedJobs?.includes(job._id)}
              >
                {user?.appliedJobs?.includes(job._id)
                  ? "Applied ✅"
                  : "Apply Now"}
              </motion.button> */}
              {user?.appliedJobs?.includes(job._id) ? (
                <button
                  disabled
                  className="w-full px-4 py-2 rounded-lg bg-gray-500 text-white font-medium cursor-not-allowed"
                >
                  ✅ Applied{" "}
                </button>
              ) : (
                <Link
                  to={`/aboutJob/${job._id}`}
                  className="relative z-10 w-full px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:opacity-90 transition"
                >
                  Apply Now
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default UserLanding;
