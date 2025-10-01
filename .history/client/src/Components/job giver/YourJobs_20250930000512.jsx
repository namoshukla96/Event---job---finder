import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { Context } from "../../Context";
import { motion } from "framer-motion";
import { FaEdit } from "react-icons/fa";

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

      console.log("jobs2", res.data);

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
      <div className="min-h-screen bg-gradient-to-br from-blue-950 via-indigo-950 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <p className="text-lg font-semibold text-blue-200">
            Loading your jobs...
          </p>
        </div>
      </div>
    );

  if (jobs.length === 0)
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-950 via-indigo-950 to-gray-900 flex items-center justify-center px-4">
        <div className="text-center max-w-md p-8 bg-blue-900 bg-opacity-50 rounded-2xl shadow-xl">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 mx-auto text-blue-400 mb-4"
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
          <h3 className="text-xl font-bold text-white mb-2">
            No Jobs Posted Yet
          </h3>
          <p className="text-blue-300 mb-6">
            Get started by creating your first job posting
          </p>
          <Link
            to={`/create-job/${id}`}
            className="inline-flex items-center px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-lg shadow-lg transition-colors"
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
                d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Create Your First Job
          </Link>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-indigo-950 to-gray-900 pb-12 px-4">
      <Navbar />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-cyan-400 mb-4">
            Your Posted Jobs
          </h2>
          <p className="text-blue-300 max-w-2xl mx-auto">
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
          <div className="bg-blue-900 bg-opacity-50 p-5 rounded-xl text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {jobs.length}
            </div>
            <div className="text-sm text-blue-300">Total Jobs</div>
          </div>
          <div className="bg-blue-900 bg-opacity-50 p-5 rounded-xl text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {jobs.filter((job) => job.jobType === "Full-Time").length}
            </div>
            <div className="text-sm text-blue-300">Full-Time</div>
          </div>
          <div className="bg-blue-900 bg-opacity-50 p-5 rounded-xl text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {jobs.filter((job) => job.jobType === "Part-time").length}
            </div>
            <div className="text-sm text-blue-300">Part-time</div>
          </div>
          <div className="bg-blue-900 bg-opacity-50 p-5 rounded-xl text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {jobs.filter((job) => job.jobType === "Remote").length}
            </div>
            <div className="text-sm text-blue-300">Remote</div>
          </div>
        </motion.div>

        {/* Job Listings */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, index) => (
            <motion.div
              key={job._id || index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-blue-900 bg-opacity-50 rounded-2xl shadow-lg border border-blue-700 hover:border-cyan-500 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-white">
                  {job.jobName}
                </h3>

                <span className="px-3 py-1 bg-cyan-900 bg-opacity-40 text-cyan-300 text-xs rounded-full font-medium">
                  {job.jobType}
                </span>
                {company._id === job.company._id ? (
                  <Link to={`/updateJob/${job._id}`}>
                    <span>
                      <FaEdit className="text-zinc-100 text-[3vh]" />
                    </span>
                  </Link>
                ) : (
                  <></>
                )}
              </div>

              <div className="space-y-3 text-sm text-blue-200 mb-6">
                <div className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-2 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>{job.Location}</span>
                </div>

                <div className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-2 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-cyan-300 font-medium">
                    ₹{job.Salary}
                  </span>
                </div>

                <div className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-2 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>
                    Deadline:{" "}
                    <span className="text-red-400">{job.deadline}</span>
                  </span>
                </div>
              </div>

              <div className="flex justify-between space-x-3">
                <Link
                  to={`/applied/${id}?job=${job._id}`}
                  className="flex-1 text-center px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  View Applications
                </Link>
                <button
                  onClick={() => handleDeleteJob(job._id)}
                  className="px-4 py-2 bg-red-800 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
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
            className="inline-flex items-center px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-lg shadow-lg transition-colors transform hover:-translate-y-0.5"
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
                d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Create New Job
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default YourJobs;
