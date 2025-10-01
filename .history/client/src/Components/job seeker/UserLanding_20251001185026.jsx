import React, { useContext } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import UserNavbar from "./UserNavbar";
import { Context } from "../../Context";

const UserLanding = () => {
  const navigate = useNavigate();
  const { user, alljobs } = useContext(Context);

  return (
    <div className="relative w-screen min-h-screen bg-[#e0e5ec] flex flex-col overflow-hidden">
      {/* Navbar */}
      <UserNavbar />

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center flex-grow text-center px-6 py-10 z-10">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold mb-4 text-[#6c63ff] tracking-tight"
        >
          Welcome Back,{" "}
          <span className="text-[#00bfa6]">{user?.username || "User"}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-gray-700 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed"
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
            className="px-8 py-3 rounded-2xl bg-[#e0e5ec] text-[#00bfa6] font-bold shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition"
          >
            🔍 Find Jobs
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/profile/${user?._id}`)}
            className="px-8 py-3 rounded-2xl bg-[#e0e5ec] text-[#6c63ff] font-bold shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition"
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
        className="p-8 max-w-6xl mx-auto w-full"
      >
        <h2 className="text-2xl font-bold text-[#6c63ff] mb-6 text-center">
          ✨ Latest Jobs for You
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {alljobs && alljobs.length > 0 ? (
            alljobs.map((job) => (
              <motion.div
                key={job._id}
                whileHover={{ scale: 1.03, y: -3 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="p-5 bg-[#e0e5ec] rounded-2xl shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] hover:shadow-[inset_5px_5px_10px_#c3c7ce,inset_-5px_-5px_10px_#ffffff] transition border border-white/10"
              >
                <h3 className="text-lg font-semibold text-[#6c63ff]">
                  {job?.jobName}
                </h3>
                <p className="text-gray-700 text-sm">
                  {job.company?.companyName}
                </p>
                <p className="text-gray-500 text-sm">{job.Location}</p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(`/aboutJob/${job._id}`)}
                  className={`mt-4 w-full px-4 py-2 rounded-xl font-medium text-white shadow transition
                    ${
                      user?.appliedJobs?.includes(job._id)
                        ? "bg-gray-500 cursor-not-allowed"
                        : "bg-[#00bfa6] hover:bg-[#6c63ff]"
                    }`}
                  disabled={user?.appliedJobs?.includes(job._id)}
                >
                  {user?.appliedJobs?.includes(job._id)
                    ? "Applied ✅"
                    : "View & Apply"}
                </motion.button>
              </motion.div>
            ))
          ) : (
            <p className="text-gray-500 italic text-center">
              No jobs available right now 🚀
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default UserLanding;
