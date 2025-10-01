import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Context } from "../../Context";
import Navbar from "./Navbar";

function UpdateJob() {
  const { Authentication } = useContext(Context);
  const { id } = useParams();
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
      setMessage(err.response?.data?.message || "Job updatedmfailed ❌");
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e293b] via-[#0f172a] to-[#020617] flex flex-row items-center justify-center p-6 text-white">
      <Navbar />
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 shadow-2xl p-8 space-y-6 transition-all duration-500 animate-fadeIn"
      >
        <h2 className="text-4xl font-bold text-center text-white mb-6">
          Update your Job
        </h2>

        {/* Job Title */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-300">
            Job Title
          </label>
          <input
            type="text"
            name="jobName"
            value={form.jobName}
            onChange={handleChange}
            placeholder="e.g. Event Decorator"
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-violet-500"
            required
          />
        </div>

        {/* Job Type */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-300">
            Job Type
          </label>
          <select
            name="jobType"
            value={form.jobType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-violet-500"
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
          <label className="block mb-1 text-sm font-medium text-gray-300">
            Location
          </label>
          <input
            type="text"
            name="Location"
            value={form.Location}
            onChange={handleChange}
            placeholder="e.g. Delhi, India"
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-violet-500"
            required
          />
        </div>

        {/* Salary */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-300">
            Salary (₹ per event/hour)
          </label>
          <input
            type="number"
            name="Salary"
            value={form.Salary}
            onChange={handleChange}
            placeholder="e.g. 5000"
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-violet-500"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-300">
            Job Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Briefly describe the job..."
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-violet-500"
            rows="3"
            required
          ></textarea>
        </div>

        {/* Requirements */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-300">
            Requirements
          </label>
          <textarea
            name="requirements"
            value={form.requirements}
            onChange={handleChange}
            placeholder="e.g. Minimum 2 years experience in events"
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-violet-500"
            rows="3"
            required
          ></textarea>
        </div>

        {/* Skills */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-300">
            Skills (comma separated)
          </label>
          <input
            type="text"
            name="Skills"
            value={form.Skills}
            onChange={handleChange}
            placeholder="e.g. Decoration, Management"
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Deadline */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-300">
            Application Deadline
          </label>
          <input
            type="date"
            name="deadline"
            value={form.deadline}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-violet-500"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl text-lg font-semibold transition-all shadow-md"
        >
          Edit Job
        </button>

        {message && (
          <p className="text-center text-sm text-gray-300 mt-2">{message}</p>
        )}
      </form>
    </div>
  );
}

export default UpdateJob;
