import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { Context } from "../../Context";
import { motion } from "framer-motion";
import { FaEdit } from "react-icons/fa";
import {
  FaEdit,
  FaBriefcase,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaCalendarAlt,
  FaTrash,
  FaEye,
  FaPlus,
} from "react-icons/fa";

const YourJobs = () => {
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const { id } = useParams();
  const { Authentication, company } = useContext(Context);
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  const getCompAllJobs = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/company/getCompAllJobs/${id}`,
        {
          headers: { Authorization: Authentication },
        }
      );
      setJobs(res.data || []);
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCompAllJobs();
  }, []);

  const handleDeleteJob = (jobId) => {
    if (window.confirm("Are you sure you want to delete this job posting?")) {
      axios
        .delete(`http://localhost:2000/job/delJob/${jobId}`, {
          headers: { Authorization: Authentication },
        })
        .then(() => {
          setJobs(jobs.filter((job) => job._id !== jobId));
          setSelectedJob(null);
        })
        .catch((err) => console.error("Error deleting job:", err));
    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-[#e0e5ec] flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            className="w-12 h-12 border-4 border-[#6c63ff] border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-lg font-semibold text-[#333]">
            Loading your jobs...
          </p>
        </div>
      </div>
    );

  if (jobs.length === 0)
    return (
      <div className="min-h-screen bg-[#e0e5ec] flex items-center justify-center px-4">
        <Navbar />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md p-8 rounded-3xl
            bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff]"
        >
          <div
            className="p-4 rounded-full
            bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
            text-[#6c63ff] mb-4 w-16 h-16 mx-auto flex items-center justify-center"
          >
            <FaBriefcase className="text-2xl" />
          </div>
          <h3 className="text-xl font-bold text-[#333] mb-2">
            No Jobs Posted Yet
          </h3>
          <p className="text-gray-600 mb-6">
            Get started by creating your first job posting
          </p>
          <Link
            to={`/create-job/${id}`}
            className="inline-flex items-center px-6 py-3 rounded-xl
              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
              hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
              text-[#6c63ff] hover:text-[#00bfa6] font-semibold transition-all"
          >
            <FaPlus className="mr-2" />
            Create Your First Job
          </Link>
        </motion.div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#e0e5ec] text-[#333] pb-12 px-4">
      <Navbar />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text mb-4">
            Your Posted Jobs
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Manage all your job postings in one place. Edit, delete, or view
            applications for each position.
          </p>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10"
        >
          {[
            {
              label: "Total Jobs",
              value: jobs.length,
              color: "from-blue-500 to-cyan-500",
            },
            {
              label: "Full-Time",
              value: jobs.filter((job) => job.jobType === "Full-Time").length,
              color: "from-green-500 to-emerald-500",
            },
            {
              label: "Part-Time",
              value: jobs.filter((job) => job.jobType === "Part-time").length,
              color: "from-orange-500 to-amber-500",
            },
            {
              label: "Remote",
              value: jobs.filter((job) => job.jobType === "Remote").length,
              color: "from-purple-500 to-pink-500",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="p-5 rounded-2xl
                bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                text-center hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition-all"
            >
              <div
                className={`text-2xl font-bold bg-gradient-to-r ${stat.color} text-transparent bg-clip-text mb-1`}
              >
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Job Listings */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, index) => (
            <motion.div
              key={job._id || index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl
                bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition-all"
            >
              {company && (
                <Link
                  to={`/updateProfile/${Comp._id}`}
                  className="absolute top-6 right-6 flex items-center justify-center w-10 h-10 rounded-full
                              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                              text-[#6c63ff] hover:text-[#00bfa6] transition"
                >
                  <FaEdit className="text-lg" />
                </Link>
              )}

              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-[#333]">
                  {job.jobName}
                </h3>
                <div className="flex items-center gap-2">
                  <span
                    className="px-3 py-1 rounded-full
                    bg-[#e0e5ec] shadow-[inset_2px_2px_4px_#c3c7ce,inset_-2px_-2px_4px_#ffffff]
                    text-[#6c63ff] text-xs font-medium"
                  >
                    {job.jobType}
                  </span>
                  {company._id === job.company._id && (
                    <Link to={`/updateJob/${job._id}`}>
                      <FaEdit className="text-[#6c63ff] hover:text-[#00bfa6] transition-colors" />
                    </Link>
                  )}
                </div>
              </div>

              <div className="space-y-3 text-sm text-gray-600 mb-6">
                <div className="flex items-center">
                  <FaMapMarkerAlt className="h-4 w-4 mr-2 text-[#6c63ff]" />
                  <span>{job.Location}</span>
                </div>

                <div className="flex items-center">
                  <FaRupeeSign className="h-4 w-4 mr-2 text-[#6c63ff]" />
                  <span className="text-[#00bfa6] font-medium">
                    ₹{job.Salary}
                  </span>
                </div>

                <div className="flex items-center">
                  <FaCalendarAlt className="h-4 w-4 mr-2 text-[#6c63ff]" />
                  <span>
                    Deadline:{" "}
                    <span className="text-red-500">{job.deadline}</span>
                  </span>
                </div>
              </div>

              <div className="flex justify-between space-x-3">
                <Link
                  to={`/applied/${id}?job=${job._id}`}
                  className="flex-1 flex items-center justify-center px-4 py-2 rounded-lg
                    bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                    hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                    text-[#6c63ff] hover:text-[#00bfa6] text-sm font-medium transition-all"
                >
                  <FaEye className="mr-2" />
                  Applications
                </Link>
                <button
                  onClick={() => handleDeleteJob(job._id)}
                  className="px-4 py-2 rounded-lg
                    bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                    hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                    text-red-500 hover:text-red-600 transition-all"
                >
                  <FaTrash />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Create New Job Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            to={`/createJob/${id}`}
            className="inline-flex items-center px-8 py-3 rounded-xl
              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
              hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
              text-[#6c63ff] hover:text-[#00bfa6] font-semibold transition-all transform hover:-translate-y-0.5"
          >
            <FaPlus className="mr-2" />
            Create New Job
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default YourJobs;
