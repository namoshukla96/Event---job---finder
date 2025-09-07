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
        await axios.delete(`http://localhost:2000/company/deleteJob/${jobId}`, {
          headers: { Authorization: Authentication },
        });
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
