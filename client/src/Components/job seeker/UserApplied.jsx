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
    <div className="min-h-screen w-full bg-[#e0e5ec] text-[#333] font-sans">
      <UserNavbar />
      <div className="p-8">
        <h1 className="text-3xl font-extrabold mb-8 text-center bg-gradient-to-r from-[#6c63ff] to-[#00bfa6] text-transparent bg-clip-text border-b border-gray-300 pb-3">
          📋 Your Applied Jobs
        </h1>

        {appliedJobs.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {appliedJobs.map((job) => (
              <div
                key={job._id}
                className="relative rounded-3xl p-6 bg-[#e0e5ec] 
                           shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] 
                           hover:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff] 
                           transition duration-300"
              >
                {/* Job Header */}
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-[#333] truncate">
                    {job.jobName}
                  </h2>
                  <Briefcase className="text-[#6c63ff] group-hover:scale-110 transition" />
                </div>

                {/* Company */}
                <p className="text-sm text-gray-600 mb-3">
                  {job.company?.companyName}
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

                {/* Requirements */}
                <p className="mt-3 text-sm text-gray-600 line-clamp-3">
                  📑 {job.requirements}
                </p>

                {/* Remove Button */}
                <div className="mt-6">
                  <button
                    onClick={() => delApplied(job._id)}
                    className="w-full px-4 py-2 rounded-full
                               bg-[#e0e5ec] text-[#00bfa6] font-semibold
                               shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                               hover:text-[#6c63ff]
                               hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition"
                  >
                    ❌ Remove Application
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-lg italic text-center mt-20">
            You haven’t applied for any jobs yet.
          </p>
        )}
      </div>
    </div>
  );
}
