import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Context } from "../../Context";
import Navbar from "./Navbar";
import { motion } from "framer-motion";

const CreateJob = () => {
  const { Authentication } = useContext(Context);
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
  const { id } = useParams();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        skills: form.Skills.split(",").map((s) => s.trim()),
      };
      const res = await axios.post(
        `http://localhost:2000/job/createJob/${id}`,
        payload,
        {
          headers: {
            Authorization: Authentication,
          },
        }
      );
      setMessage(res.data.message || "Job created successfully ✅");
      navigate("/compLanding");
    } catch (err) {
      setMessage(err.response?.data?.message || "Job creation failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white">
      <Navbar />

      <div className="flex items-center justify-center p-6">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-2xl bg-white/5 backdrop-blur-xl rounded-3xl border border-blue-900/40 shadow-2xl p-8 space-y-6"
        >
          <motion.h2
            className="text-4xl font-bold text-center text-blue-400 mb-6"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            🚀 Post a Job
          </motion.h2>

          {/* Job Title */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-300">
              Job Title
            </label>
            <input
              type="text"
              name="jobName"
              value={form.jobName}
              onChange={handleChange}
              placeholder="e.g. Event Decorator"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Job Type */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-300">
              Job Type
            </label>
            <select
              name="jobType"
              value={form.jobType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-300">
              Location
            </label>
            <input
              type="text"
              name="Location"
              value={form.Location}
              onChange={handleChange}
              placeholder="e.g. Delhi, India"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Salary */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-300">
              Salary (₹ per event/hour)
            </label>
            <input
              type="number"
              name="Salary"
              value={form.Salary}
              onChange={handleChange}
              placeholder="e.g. 5000"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-300">
              Job Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Briefly describe the job..."
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              required
            ></textarea>
          </div>

          {/* Requirements */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-300">
              Requirements
            </label>
            <textarea
              name="requirements"
              value={form.requirements}
              onChange={handleChange}
              placeholder="e.g. Minimum 2 years experience in events"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              required
            ></textarea>
          </div>

          {/* Skills */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-300">
              Skills (comma separated)
            </label>
            <input
              type="text"
              name="Skills"
              value={form.Skills}
              onChange={handleChange}
              placeholder="e.g. Decoration, Management"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Deadline */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-300">
              Application Deadline
            </label>
            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg font-semibold transition-all shadow-lg hover:shadow-blue-500/40"
          >
            Post Job
          </motion.button>

          {message && (
            <p className="text-center text-sm text-gray-300 mt-2">{message}</p>
          )}
        </motion.form>
      </div>
    </div>
  );
};

export default CreateJob;
