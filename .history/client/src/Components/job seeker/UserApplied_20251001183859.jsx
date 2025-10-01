"use client";
import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Context } from "../../Context";
import UserNavbar from "./UserNavbar";
import { Briefcase, MapPin, Calendar, DollarSign, Users } from "lucide-react";

export default function UserApplied() {
  const { UserAuthentication } = useContext(Context);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const { id } = useParams();

  const delApplied = async (jobId) => {
    try {
      const res = await axios.put(
        `http://localhost:2000/user/DelApplied/${id}`,
        { jobId },
        { headers: { Authorization: UserAuthentication } }
      );
      console.log(res.data);
      setAppliedJobs((prev) => prev.filter((job) => job._id !== jobId));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const res = await axios.get(
          `http://localhost:2000/user/getAplliedAllJobs/${id}`,
          { headers: { Authorization: UserAuthentication } }
        );
        setAppliedJobs(res.data.appliedJobs);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAppliedJobs();
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#e0e5ec] text-white font-sans">
      <UserNavbar />
      <div className="p-8 ">
        <h1 className="text-3xl font-extrabold mb-8 border-b border-gray-700 pb-3 text-center bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
          📋 Your Applied Jobs
        </h1>

        {appliedJobs.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {appliedJobs.map((job) => (
              <div
                key={job._id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 p-6 border border-white/10 shadow-lg hover:shadow-2xl transition duration-300"
              >
                {/* Job Header */}
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-white truncate">
                    {job.jobName}
                  </h2>
                  <Briefcase className="text-blue-400 group-hover:scale-110 transition" />
                </div>

                {/* Company */}
                <p className="text-sm text-gray-400 mb-3">
                  {job.company?.companyName}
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

                {/* Requirements */}
                <p className="mt-3 text-sm text-gray-400 line-clamp-3">
                  📑 {job.requirements}
                </p>

                {/* Remove Button */}
                <div className="mt-6">
                  <button
                    onClick={() => delApplied(job._id)}
                    className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white font-medium hover:opacity-90 transition"
                  >
                    ❌ Remove Application
                  </button>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition" />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-lg italic text-center mt-20    ">
            You haven’t applied for any jobs yet.
          </p>
        )}
      </div>
    </div>
  );
}
