"use client";
import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Context } from "../../Context";
import UserNavbar from "./UserNavbar";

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
      // Remove job instantly from UI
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
    <div className="min-h-screen w-full bg-gradient-to-br from-black via-gray-900 to-purple-900 text-white p-8 font-sans">
      <UserNavbar />
      <h1 className="text-3xl font-extrabold mb-8 border-b border-gray-700 pb-3">
        📋 Your Applied Jobs
      </h1>

      {appliedJobs.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {appliedJobs.map((job) => (
            <div
              key={job._id}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300"
            >
              <div className="mb-3">
                <h2 className="text-xl font-bold text-purple-400">
                  {job.jobName}
                </h2>
                <p className="text-sm text-gray-300">
                  {job.company?.companyName}
                </p>
              </div>

              <div className="space-y-1 text-sm text-gray-400">
                <p>💼 {job.jobType}</p>
                <p>🛠 Skills: {job.Skills?.join(", ")}</p>
                <p>💰 {job.Salary}</p>
                <p>📍 {job.Location}</p>
                <p>👥 Openings: {job.numberOfOpening}</p>
                <p>📑 Requirements: {job.requirements}</p>
                <p className="text-xs text-gray-500">
                  ⏳ Deadline: {job.deadline}
                </p>
              </div>

              <button
                onClick={() => delApplied(job._id)}
                className="mt-4 w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium hover:from-red-600 hover:to-pink-600 transition-all duration-200"
              >
                ❌ Remove Application
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400 text-lg italic">
          You haven’t applied for any jobs yet.
        </p>
      )}
    </div>
  );
}
