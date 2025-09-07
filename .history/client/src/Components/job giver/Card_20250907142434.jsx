import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Context } from "../context/Context"; // adjust path if needed

function Card() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { Authentication, company } = useContext(Context);

  const getCompAllJobs = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/company/getCompAllJobs/${company._id}`,
        {
          headers: { Authorization: Authentication },
        }
      );

      setJobs(res.data || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    try {
      await axios.delete(`http://localhost:2000/company/deleteJob/${jobId}`, {
        headers: { Authorization: Authentication },
      });
      setJobs(jobs.filter((job) => job._id !== jobId));
    } catch (error) {
      console.error("Error deleting job:", error);
    }
  };

  useEffect(() => {
    getCompAllJobs();
  }, []);

  if (loading) {
    return <p className="text-center text-blue-300">Loading jobs...</p>;
  }

  return (
    <div>
      {jobs.length === 0 ? (
        <p className="text-center text-gray-400">No jobs found</p>
      ) : (
        jobs.map((job, index) => (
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
            </div>

            <div className="space-y-3 text-sm text-blue-200 mb-6">
              <div className="flex items-center">
                <span className="text-cyan-400 mr-2">📍</span>
                <span>{job.Location}</span>
              </div>

              <div className="flex items-center">
                <span className="text-cyan-400 mr-2">💰</span>
                <span className="text-cyan-300 font-medium">₹{job.Salary}</span>
              </div>

              <div className="flex items-center">
                <span className="text-cyan-400 mr-2">📅</span>
                <span>
                  Deadline: <span className="text-red-400">{job.deadline}</span>
                </span>
              </div>
            </div>

            <div className="flex justify-between space-x-3">
              <Link
                to={`/applied/${company._id}?job=${job._id}`}
                className="flex-1 text-center px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium rounded-lg transition-colors"
              >
                View Applications
              </Link>
              <button
                onClick={() => handleDeleteJob(job._id)}
                className="px-4 py-2 bg-red-800 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                🗑️
              </button>
            </div>
          </motion.div>
        ))
      )}
    </div>
  );
}

export default Card;
