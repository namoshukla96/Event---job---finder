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
      <div className="flex items-center justify-center min-h-screen bg-[#e0e5ec] text-gray-500 text-lg">
        Loading job details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e0e5ec] ">
      <UserNavbar />
      <div className="flex items-center justify-center mt-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-5xl bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] rounded-2xl p-10 border border-white/10"
        >
          {/* Header */}
          <div className="mb-8 border-b border-gray-300 pb-6">
            <h1 className="text-4xl font-extrabold text-[#6c63ff] flex items-center gap-3">
              <Briefcase className="w-8 h-8 text-[#00bfa6]" />
              {job.jobName}
            </h1>
            <p className="text-gray-700 mt-2">{job.description}</p>
          </div>

          {/* Job Info Grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            <InfoCard
              icon={<ClipboardList className="w-5 h-5 text-[#6c63ff]" />}
              label="Type"
              value={job.jobType}
            />
            <InfoCard
              icon={<MapPin className="w-5 h-5 text-[#00bfa6]" />}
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
            <h2 className="font-semibold text-gray-700 mb-3 text-lg">
              Skills Required
            </h2>
            {job.Skills && job.Skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {job.Skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-[#e0e5ec] px-3 py-1 rounded-full text-sm font-medium shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] hover:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] transition"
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
          <div className="mt-10">
            <h2 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <Building className="w-5 h-5 text-gray-500" />
              Company
            </h2>
            <p className="text-gray-700 text-lg font-medium">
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
                         bg-[#e0e5ec] text-[#00bfa6] text-lg font-bold rounded-xl shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                         hover:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] transition-all"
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
  <div className="flex items-center gap-3 p-5 rounded-xl bg-[#e0e5ec] border border-white/10 shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] hover:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] transition">
    {icon}
    <div>
      <h2 className="font-semibold text-gray-700">{label}</h2>
      <p className="text-gray-500">{value}</p>
    </div>
  </div>
);

export default AboutJob;
