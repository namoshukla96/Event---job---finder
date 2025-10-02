import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Context } from "../../Context";
import Navbar from "./Navbar";
import { motion } from "framer-motion";

function UpdateJob() {
  const { Authentication } = useContext(Context);
  const { id } = useParams();
  const navigate = useNavigate();
  const [jobInfo, setJobInfo] = useState({});

  const [form, setForm] = useState({
    jobName: "",
    jobType: "",
    Skills: [],
    description: "",
    Salary: "",
    Location: "",
    deadline: "",
    numberOfOpenings: "",
    requirements: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getJobById = async () => {
    const res = await axios.get(`http://localhost:2000/job/getById/${id}`);
    setJobInfo(res.data.job);
    setForm({
      jobName: res.data.job.jobName || "",
      jobType: res.data.job.jobType || "",
      Skills: res.data.job.Skills?.join(", ") || "",
      description: res.data.job.description || "",
      Salary: res.data.job.Salary || "",
      Location: res.data.job.Location || "",
      deadline: res.data.job.deadline || "",
      numberOfOpenings: res.data.job.numberOfOpenings || "",
      requirements: res.data.job.requirements || "",
    });
  };

  useEffect(() => {
    getJobById();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        skills: form.Skills.split(",").map((s) => s.trim()),
      };
      const res = await axios.put(
        `http://localhost:2000/job/UpdateJob/${id}`,
        payload,
        {
          headers: {
            Authorization: Authentication,
          },
        }
      );
      setMessage(res.data.message || "Job updated successfully ✅");
      navigate("/compLanding");
    } catch (err) {
      setMessage(err.response?.data?.message || "Job update failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-[#e0e5ec] text-[#333]">
      <Navbar />
      
      <div className="flex items-center justify-center p-6">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative rounded-3xl p-8 w-full max-w-2xl
            bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] 
            hover:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff] 
            transition"
        >
          <motion.h2
            className="text-3xl font-extrabold text-center bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text mb-6"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            ✏️ Update Job
          </motion.h2>

          {/* Job Title */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Job Title
            </label>
            <input
              type="text"
              name="jobName"
              value={form.jobName}
              onChange={handleChange}
              placeholder="e.g. Event Decorator"
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              required
            />
          </div>

          {/* Job Type */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Job Type
            </label>
            <select
              name="jobType"
              value={form.jobType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              required
            >
              <option value="">Select Type</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Freelance">Freelance</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          {/* Location */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Location
            </label>
            <input
              type="text"
              name="Location"
              value={form.Location}
              onChange={handleChange}
              placeholder="e.g. Delhi, India"
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              required
            />
          </div>

          {/* Salary */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Salary (₹ per event/hour)
            </label>
            <input
              type="number"
              name="Salary"
              value={form.Salary}
              onChange={handleChange}
              placeholder="e.g. 5000"
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              required
            />
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Job Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Briefly describe the job..."
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              rows="3"
              required
            ></textarea>
          </div>

          {/* Requirements */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Requirements
            </label>
            <textarea
              name="requirements"
              value={form.requirements}
              onChange={handleChange}
              placeholder="e.g. Minimum 2 years experience in events"
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              rows="3"
              required
            ></textarea>
          </div>

          {/* Skills */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Skills (comma separated)
            </label>
            <input
              type="text"
              name="Skills"
              value={form.Skills}
              onChange={handleChange}
              placeholder="e.g. Decoration, Management"
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
            />
          </div>

          {/* Deadline */}
          <div className="mb-6">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Application Deadline
            </label>
            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              required
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 rounded-xl text-lg font-semibold transition-all
              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
              hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
              text-[#6c63ff] hover:text-[#00bfa6]"
          >
            Update Job
          </motion.button>

          {message && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-sm mt-4 text-gray-600"
            >
              {message}
            </motion.p>
          )}
        </motion.form>
      </div>
    </div>
  );
}

export default UpdateJob;