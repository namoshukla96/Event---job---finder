import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import UserNavbar from "./UserNavbar";

const UserLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-screen min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center overflow-hidden">
      {/* Floating Shapes */}
      <UserNavbar />
      <motion.div
        className="absolute w-72 h-72 bg-pink-400 rounded-full blur-3xl opacity-40"
        animate={{ y: [0, 50, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        style={{ top: "10%", left: "-10%" }}
      />
      <motion.div
        className="absolute w-80 h-80 bg-orange-400 rounded-full blur-3xl opacity-40"
        animate={{ y: [0, -50, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        style={{ bottom: "10%", right: "-15%" }}
      />

      {/* Content */}
      <div className="text-center text-white z-10 px-6">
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
          Ready to explore the best job opportunities tailored just for you?
          Let’s get started.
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
            className="px-6 py-3 bg-yellow-400 text-purple-900 font-semibold rounded-lg shadow-lg hover:bg-yellow-300 transition"
          >
            🔍 Find Jobs
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="px-6 py-3 bg-white text-purple-700 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
          >
            👤 View Profile
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default UserLanding;
