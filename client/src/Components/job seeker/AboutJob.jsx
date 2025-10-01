import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Context } from "../../Context";
import { motion } from "framer-motion";
import UserNavbar from "./UserNavbar";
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
  const [job, setJob] = useState({});
  const { id } = useParams();
  const { applyJob } = useContext(Context);

  const getJob = async () => {
    try {
      const res = await axios.get(`http://localhost:2000/job/getById/${id}`);
      setJob(res.data.job);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getJob();
  }, [id]);

  if (!job) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0f172a] text-gray-400 text-lg">
        Loading job details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]  p-6">
      <UserNavbar />
      <div className="flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-5xl bg-[#0f172a]/90 shadow-2xl rounded-2xl p-10 border border-blue-900/40"
        >
          {/* Header */}
          <div className="mb-8 border-b border-gray-700 pb-6">
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 flex items-center gap-3">
              <Briefcase className="w-8 h-8 text-purple-400" />
              {job.jobName}
            </h1>
            <p className="text-gray-300 mt-2">{job.description}</p>
          </div>

          {/* Job Info Grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            <InfoCard
              icon={<ClipboardList className="w-5 h-5 text-blue-400" />}
              label="Type"
              value={job.jobType}
            />
            <InfoCard
              icon={<MapPin className="w-5 h-5 text-pink-400" />}
              label="Location"
              value={job.Location}
            />
            <InfoCard
              icon={<DollarSign className="w-5 h-5 text-green-400" />}
              label="Salary"
              value={`₹${job.Salary}`}
            />
            <InfoCard
              icon={<Calendar className="w-5 h-5 text-red-400" />}
              label="Deadline"
              value={job.deadline}
            />
            <InfoCard
              icon={<Users className="w-5 h-5 text-yellow-400" />}
              label="Openings"
              value={job.numberOfOpening}
            />
            <InfoCard
              icon={<ClipboardList className="w-5 h-5 text-indigo-400" />}
              label="Requirements"
              value={job.requirements}
            />
          </div>

          {/* Skills Section */}
          <div className="mt-10">
            <h2 className="font-semibold text-gray-200 mb-3 text-lg">
              Skills Required
            </h2>
            {job.Skills && job.Skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {job.Skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md hover:shadow-purple-700/40 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-400">No skills listed</p>
            )}
          </div>

          {/* Company Section */}
          <div className="mt-10">
            <h2 className="font-semibold text-gray-200 mb-2 flex items-center gap-2">
              <Building className="w-5 h-5 text-gray-400" />
              Company
            </h2>
            <p className="text-gray-300 text-lg font-medium">
              {job.company?.companyName}
            </p>
          </div>

          {/* Apply Button */}
          <div className="mt-12 text-center">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => applyJob(job?._id)}
              className="px-10 py-4 
                       bg-gradient-to-r from-blue-600 to-purple-600 
                       text-white text-lg font-bold tracking-wide
                       rounded-xl shadow-lg shadow-blue-900/50 
                       hover:shadow-purple-900/50 transition-all"
            >
              🚀 Apply Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Reusable Info Card
const InfoCard = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 p-5 rounded-lg bg-[#1e293b]/60 border border-gray-700 hover:border-blue-500/50 transition">
    {icon}
    <div>
      <h2 className="font-semibold text-gray-200">{label}</h2>
      <p className="text-gray-400">{value}</p>
    </div>
  </div>
);

export default AboutJob;
