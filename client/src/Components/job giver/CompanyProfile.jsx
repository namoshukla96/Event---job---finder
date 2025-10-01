import React, { useContext, useState, useEffect } from "react";
import { Context } from "../../Context";
import { motion } from "framer-motion";
import { FaEdit } from "react-icons/fa";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";

const CompanyProfile = () => {
  const { company } = useContext(Context);
  const [Comp, setComp] = useState({});
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  const getCompany = async () => {
    try {
      const res = await axios(
        `http://localhost:2000/company/getCompById/${id}`
      );
      setComp(res.data.exists);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCompany();
    // mimic async loading (you can adjust with real data fetching)
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!company) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0f172a] text-white text-xl">
        No company data found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] ">
      <Navbar />
      <div className="flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-[#1e293b] relative text-white rounded-2xl shadow-2xl p-8 max-w-lg w-full border border-blue-800/40"
        >
          <motion.h2
            className="text-3xl font-bold mb-6 text-blue-400 text-center"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Company Profile
          </motion.h2>
          {company && (
            <Link
              to={`/updateProfile/${Comp._id}`}
              className="absolute right-5 "
            >
              <span>
                <FaEdit className="text-[3vh]" />
              </span>
            </Link>
          )}

          <div className="space-y-4  ">
            <p>
              <strong className="text-blue-300">Name:</strong>{" "}
              {Comp.companyName}
            </p>
            <p>
              <strong className="text-blue-300">Email:</strong> {Comp.email}
            </p>
            <p>
              <strong className="text-blue-300">Website:</strong>{" "}
              {company.website || "N/A"}
            </p>
            <p>
              <strong className="text-blue-300">Phone:</strong> {Comp.phone}
            </p>
            <p>
              <strong className="text-blue-300">About:</strong> {Comp.about}
            </p>
          </div>

          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold mb-3 text-blue-400">
              Jobs Posted
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-200">
              {Comp.jobs && Comp.jobs.length > 0 ? (
                Comp.jobs.map((job, index) => (
                  <motion.li
                    key={job._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="hover:text-blue-300 transition-colors duration-200"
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
