"use client";
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Briefcase, MapPin, Calendar, DollarSign, Users } from "lucide-react";
import { Context } from "../../Context";
import { RiChatVoiceAiFill } from "react-icons/ri";
import UserNavbar from "./UserNavbar";

export default function AllJobs() {
  const { alljobs, user, UserAuthentication } = useContext(Context);
  const [search, setSearch] = useState("");

  const sendMembers = async (id) => {
    try {
      await axios.put(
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
    <div className="min-h-screen bg-[#e0e5ec] text-[#333]">
      <UserNavbar />
      <div className="max-w-6xl mx-auto mt-6">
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
            className="w-full max-w-md px-4 py-2 rounded-lg bg-[#e0e5ec] border-none text-[#333]
            shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] focus:outline-none focus:ring-2 focus:ring-[#6c63ff]"
          />
        </div>

        {alljobs.length === 0 ? (
          <p className="text-gray-500 text-center text-lg">
            No jobs available right now.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredJob.map((job, index) => (
              <div
                key={job._id || index}
                className="relative rounded-3xl p-6 bg-[#e0e5ec] 
                shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] 
                hover:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff] 
                transition duration-300"
              >
                {/* Chat Button */}
                <Link
                  to={`/chat/${job.company._id}/Company`}
                  onClick={() => sendMembers(job.company._id)}
                  className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full
                  bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                  text-[#6c63ff] hover:text-[#00bfa6] transition"
                >
                  <RiChatVoiceAiFill className="text-xl" />
                </Link>

                {/* Job Header */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#333] truncate">
                    {job.jobName}
                  </h3>
                  <Briefcase className="text-[#6c63ff]" />
                </div>

                {/* Company */}
                <p className="text-sm text-gray-600 mb-3">
                  {job.company.companyName}
                </p>

                {/* Job Details */}
                <div className="space-y-2 text-sm text-gray-700">
                  <p className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-[#00bfa6]" />
                    <span className="font-medium">₹{job.Salary}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#6c63ff]" />
                    {job.Location}
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-yellow-500" />
                    {job.numberOfOpening} Openings
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-red-500" />
                    Deadline:{" "}
                    <span className="text-red-400 font-medium">
                      {job.deadline}
                    </span>
                  </p>
                </div>

                {/* Skills */}
                {job.Skills?.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-[#00bfa6] mb-2">
                      Skills:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {job.Skills.map((skill, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full text-xs font-medium select-none
                          bg-[#e0e5ec] text-[#6c63ff]
                          shadow-[5px_5px_10px_#c3c7ce,-5px_-5px_10px_#ffffff]
                          hover:shadow-[inset_5px_5px_10px_#c3c7ce,inset_-5px_-5px_10px_#ffffff] transition"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Apply Button */}
                <div className="mt-6">
                  {user?.appliedJobs?.includes(job._id) ? (
                    <button
                      disabled
                      className="w-full px-4 py-2 rounded-full
                      bg-gray-400 text-white font-medium cursor-not-allowed shadow-inner"
                    >
                      ✅ Applied
                    </button>
                  ) : (
                    <Link
                      to={`/aboutJob/${job._id}`}
                      className="w-full inline-block px-6 py-3 rounded-full
                      bg-[#e0e5ec] text-[#00bfa6] font-semibold text-center
                      shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                      hover:text-[#6c63ff]
                      hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition"
                    >
                      Apply Now
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
