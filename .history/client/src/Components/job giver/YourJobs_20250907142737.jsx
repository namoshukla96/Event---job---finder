import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { Context } from "../../Context";
import { motion } from "framer-motion";
import Card from "./Card";
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { Context } from "../../Context";
import { motion } from "framer-motion";
import Card from "./Card";

const YourJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { Authentication } = useContext(Context);

  const getCompAllJobs = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/company/getCompAllJobs/${id}`,
        { headers: { Authorization: Authentication } }
      );
      setJobs(res.data || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (window.confirm("Are you sure you want to delete this job posting?")) {
      try {
        await axios.delete(
          `http://localhost:2000/company/deleteJob/${jobId}`,
          { headers: { Authorization: Authentication } }
        );
        setJobs((prev) => prev.filter((job) => job._id !== jobId));
      } catch (err) {
        console.error("Error deleting job:", err);
      }
    }
  };

  useEffect(() => {
    getCompAllJobs();
  }, []);

  if (loading) {
    return <p className="text-center text-blue-300">Loading jobs...</p>;
  }

  if (jobs.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl text-white">No Jobs Posted Yet</h2>
        <Link
          to={`/create-job/${id}`}
          className="mt-4 inline-block bg-cyan-500 text-white px-4 py-2 rounded-lg"
        >
          Create Your First Job
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-indigo-950 to-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-blue-900 bg-opacity-50 p-5 rounded-xl text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {jobs.length}
            </div>
            <div className="text-sm text-blue-300">Total Jobs</div>
          </div>
          <div className="bg-blue-900 bg-opacity-50 p-5 rounded-xl text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {jobs.filter((j) => j.jobType === "Full-Time").length}
            </div>
            <div className="text-sm text-blue-300">Full-Time</div>
          </div>
          <div className="bg-blue-900 bg-opacity-50 p-5 rounded-xl text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {jobs.filter((j) => j.jobType === "Part-time").length}
            </div>
            <div className="text-sm text-blue-300">Part-time</div>
          </div>
          <div className="bg-blue-900 bg-opacity-50 p-5 rounded-xl text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {jobs.filter((j) => j.jobType === "Remote").length}
            </div>
            <div className="text-sm text-blue-300">Remote</div>
          </div>
        </div>

        {/* Job Listings */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, index) => (
            <Card
              key={job._id}
              job={job}
              index={index}
              onDelete={handleDeleteJob}
              companyId={id}
            />
          ))}
        </div>

        {/* Create New Job */}
        <div className="text-center mt-12">
          <Link
            to={`/create-job/${id}`}
            className="inline-flex items-center px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-lg shadow-lg transition-colors transform hover:-translate-y-0.5"
          >
            + Create New Job
          </Link>
        </div>
      </div>
    </div>
  );
};

export default YourJobs;

const YourJobs = () => {
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const { id } = useParams();
  const { Authentication } = useContext(Context);
  // const [jobs, setJobs] = useState([]);
  // const getCompAllJobs = async () => {
  //   try {
  //     const res = await axios.get(
  //       `http://localhost:2000/company/getCompAllJobs/${id}`,
  //       {
  //         headers: { Authorization: Authentication },
  //       }
  //     );

  //     setJobs(res.data || []);

  //     console.log("jobs2", res.data);

  //     setLoading(false);
  //   } catch {
  //     setLoading(false);
  //   }
  // };
  // useEffect(() => {
  //   getCompAllJobs();
  // }, []);

  const handleDeleteJob = (jobId) => {
    if (window.confirm("Are you sure you want to delete this job posting?")) {
      axios
        .delete(`http://localhost:2000/company/deleteJob/${jobId}`, {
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
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-indigo-950 to-gray-900 py-12 px-4">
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
          <Card />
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
