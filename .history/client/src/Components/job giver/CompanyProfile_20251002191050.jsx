import React, { useContext, useState, useEffect } from "react";
import { Context } from "../../Context";
import { motion } from "framer-motion";
import { FaEdit } from "react-icons/fa";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";

const CompanyProfile = () => {
  const { company } = useContext(Context);
  const [Comp, setComp] = useState({});
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  const getCompany = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/company/getCompById/${id}`
      );
      setComp(res.data.exists);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCompany();
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#e0e5ec] text-[#333]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-[#6c63ff] border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!company) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#e0e5ec] text-[#333] text-xl">
        No company data found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e0e5ec] text-[#333]">
      <Navbar />

      <div className="flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative rounded-3xl p-8 w-full max-w-lg
            bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] 
            hover:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff] 
            transition"
        >
          {/* Title */}
          <motion.h2
            className="text-3xl font-extrabold text-center bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text mb-6"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Company Profile
          </motion.h2>

          {/* Edit Icon */}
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

          {/* Company Details */}
          <div className="space-y-4 text-sm text-gray-700">
            <p>
              <strong className="text-[#6c63ff]">Name:</strong>{" "}
              {Comp.companyName}
            </p>
            <p>
              <strong className="text-[#6c63ff]">Email:</strong> {Comp.email}
            </p>
            <p>
              <strong className="text-[#6c63ff]">Website:</strong>{" "}
              {Comp.website || "N/A"}
            </p>
            <p>
              <strong className="text-[#6c63ff]">Phone:</strong> {Comp.phone}
            </p>
            <p>
              <strong className="text-[#6c63ff]">About:</strong> {Comp.about}
            </p>
          </div>

          {/* Jobs Section */}
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold mb-3 text-[#00bfa6]">
              Jobs Posted
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              {Comp.jobs && Comp.jobs.length > 0 ? (
                Comp.jobs.map((job, index) => (
                  <motion.li
                    key={job._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="hover:text-[#6c63ff] transition-colors duration-200"
                  >
                    {job.jobName}
                  </motion.li>
                ))
              ) : (
                <li>No jobs posted yet.</li>
              )}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default CompanyProfile;
