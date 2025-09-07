import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Context } from "../../Context";
import { motion } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Calendar,
  DollarSign,
  Users,
  ClipboardList,
  Building,
} from "lucide-react";

function AboutJob() {
  const [job, setJob] = useState(null);
  const { id } = useParams();
  const { applyJob } = useContext(Context);

  const getJob = async () => {
    try {
      const res = await axios.get(`http://localhost:2000/job/getById/${id}`);
      setJob(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getJob();
  }, [id]);

  if (!job) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500 text-lg">
        Loading job details...
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto mt-10 bg-white shadow-xl rounded-2xl p-8 relative"
    >
      {/* Header */}
      <div className="mb-8 border-b pb-6">
        <h1 className="text-4xl font-extrabold text-blue-600 flex items-center gap-3">
          <Briefcase className="w-8 h-8 text-purple-500" />
          {job.jobName}
        </h1>
        <p className="text-gray-500 mt-2">{job.description}</p>
      </div>

      {/* Job Info Grid */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex items-center gap-3">
          <ClipboardList className="w-5 h-5 text-blue-500" />
          <div>
            <h2 className="font-semibold text-gray-800">Type</h2>
            <p className="text-gray-600">{job.jobType}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-pink-500" />
          <div>
            <h2 className="font-semibold text-gray-800">Location</h2>
            <p className="text-gray-600">{job.Location}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <DollarSign className="w-5 h-5 text-green-500" />
          <div>
            <h2 className="font-semibold text-gray-800">Salary</h2>
            <p className="text-green-600 font-medium">₹{job.Salary}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-red-500" />
          <div>
            <h2 className="font-semibold text-gray-800">Deadline</h2>
            <p className="text-red-500">{job.deadline}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-yellow-500" />
          <div>
            <h2 className="font-semibold text-gray-800">Openings</h2>
            <p className="text-gray-600">{job.numberOfOpening}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ClipboardList className="w-5 h-5 text-indigo-500" />
          <div>
            <h2 className="font-semibold text-gray-800">Requirements</h2>
            <p className="text-gray-600">{job.requirements}</p>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="mt-8">
        <h2 className="font-semibold text-gray-800 mb-3">Skills Required</h2>
        {job.Skills && job.Skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {job.Skills.map((skill, index) => (
              <span
                key={index}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No skills listed</p>
        )}
      </div>

      {/* Company Section */}
      <div className="mt-8">
        <h2 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <Building className="w-5 h-5 text-gray-600" />
          Company
        </h2>
        <p className="text-gray-600 text-lg font-medium">
          {job.company?.companyName}
        </p>
      </div>

      {/* Apply Button */}
      <div className="mt-10 text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => applyJob(job._id)}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:opacity-90 transition"
        >
          🚀 Apply Now
        </motion.button>
      </div>
    </motion.div>
  );
}

export default AboutJob;
