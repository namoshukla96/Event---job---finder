"use client";
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Briefcase, MapPin, Calendar, DollarSign, Users } from "lucide-react";
import { Context } from "../../Context";
import { RiChatVoiceAiFill } from "react-icons/ri";

export default function AllJobs() {
  const { alljobs, user, UserAuthentication } = useContext(Context);
  const [search, setSearch] = useState("");

  const sendMembers = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:2000/user/members/${id}`,
        { userId: user._id },

        { headers: { Authorization: UserAuthentication } }
      );
    } catch (error) {
      console.log(error);
    }
  };

  const filteredJob = alljobs.filter((job) => {
    const term = search.toLowerCase();
    return (
      job?.jobName.toLowerCase().includes(term) ||
      job.company?.companyName?.toLowerCase().includes(term) ||
      job?.Location.toLowerCase().includes(term) ||
      job?.Skills.some((skill) => skill.toLowerCase().includes(term))
    );
  });

  return (
    <div className="max-w-6xl mx-auto mt-12 px-4">
      <h2 className="text-3xl font-extrabold text-center bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text mb-12">
        📋 Explore Event Management Jobs
      </h2>
      {/* 🔍 Search Input */}
      <div className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="Search jobs, companies, skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>
      {alljobs.length === 0 ? (
        <p className="text-gray-400 text-center text-lg">
          No jobs available right now.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredJob.map((job, index) => (
            <div
              key={job._id || index}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 p-6 border border-white/10 shadow-lg hover:shadow-2xl transition duration-300"
            >
              <Link
                to={`/chat/${job.company._id}`}
                className="relative z-10 w-full px-4 py-2 rounded-lg  font-medium hover:opacity-90 transition"
                onClick={() => sendMembers(job.company._id)}
              >
                <RiChatVoiceAiFill className="text-[5vh]" />
              </Link>

              {/* Header */}
              <div className="flex items-center justify-between mt-3 mb-4">
                <h3 className="text-xl font-semibold text-white truncate">
                  {job.jobName}
                </h3>
                <Briefcase className="text-blue-400 group-hover:scale-110 transition" />
              </div>

              {/* Company */}
              <p className="text-sm text-gray-400 mb-4">
                {job.company.companyName}
              </p>

              {/* Job Details */}
              <div className="space-y-2 text-sm text-gray-300">
                <p className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-400" />
                  <span className="font-medium text-green-400">
                    ₹{job.Salary}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-pink-400" />
                  {job.Location}
                </p>
                <p className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-yellow-400" />
                  {job.numberOfOpening} Openings
                </p>
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-red-400" />
                  Deadline:{" "}
                  <span className="text-red-300 font-medium">
                    {job.deadline}
                  </span>
                </p>
              </div>

              {/* Skills */}
              {job.Skills && job.Skills.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium text-gray-200 mb-2">Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.Skills.map((skill, i) => (
                      <span
                        key={i}
                        className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Apply Button */}
              {/* <div className="mt-6">
                <Link
                  to={`/aboutJob/${job._id}`}
                  className="relative z-10 w-full px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:opacity-90 transition"
                >
                  Apply Now
                </Link>
              </div> */}
              <div className="mt-6">
                {user?.appliedJobs?.includes(job._id) ? (
                  <button
                    disabled
                    className="w-full px-4 py-2 rounded-lg bg-gray-500 text-white font-medium cursor-not-allowed"
                  >
                    {" "}
                    ✅ Applied{" "}
                  </button>
                ) : (
                  <Link
                    to={`/aboutJob/${job._id}`}
                    className=" w-full px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:opacity-90 transition"
                  >
                    Apply Now{" "}
                  </Link>
                )}
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
