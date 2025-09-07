"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function AllJobs() {
  const [alljobs, setAllJobs] = useState([]);

  const getAllJobs = async () => {
    try {
      const res = await axios.get(`http://localhost:2000/job/AllJobs`);
      setAllJobs(res.data.job);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllJobs();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h2 className="text-2xl font-bold text-center text-blue-500 mb-8">
        📋 Event Management Jobs
      </h2>

      {alljobs.length === 0 ? (
        <p className="text-gray-400 text-center">
          No jobs available right now.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {alljobs.map((job, index) => (
            <div
              key={job._id || index}
              className="p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg hover:shadow-xl transition duration-300"
            >
              {/* Job Title */}
              <h3 className="text-lg font-semibold text-white mb-2">
                {job.jobName}
              </h3>

              {/* Company */}
              <p className="text-sm text-gray-300 mb-3">
                {job.company.companyName}
              </p>

              {/* Details */}
              <div className="space-y-2 text-gray-200 text-sm">
                <p>
                  <span className="font-medium text-gray-100">Type:</span>{" "}
                  {job.jobType}
                </p>
                <p>
                  <span className="font-medium text-gray-100">Salary:</span>{" "}
                  <span className="text-green-400 font-semibold">
                    ₹{job.Salary}
                  </span>
                </p>
                <p>
                  <span className="font-medium text-gray-100">Location:</span>{" "}
                  {job.Location}
                </p>
                <p>
                  <span className="font-medium text-gray-100">Openings:</span>{" "}
                  {job.numberOfOpening}
                </p>
                <p>
                  <span className="font-medium text-gray-100">Deadline:</span>{" "}
                  <span className="text-red-400">{job.deadline}</span>
                </p>
              </div>

              {/* Skills */}
              {job.Skills && job.Skills.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium text-gray-100 mb-1">Skills:</h4>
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
              {job.requirements && (
                <p className="mt-4 text-sm text-gray-300">
                  <span className="font-medium text-gray-100">
                    Requirements:
                  </span>{" "}
                  {job.requirements}
                </p>
              )}

              {/* Apply Button */}
              <div className="mt-6 text-center">
                <Link to={`/aboutJob/${job._id}`}>
                  {" "}
                  <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                    Apply Now
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
