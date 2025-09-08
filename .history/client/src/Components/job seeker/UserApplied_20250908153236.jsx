"use client";
import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Context } from "../../Context";

export default function UserApplied() {
  const { UserAuthentication } = useContext(Context);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const { id } = useParams();

  const delApplied = async (jobId) => {
    try {
      const res = await axios.put(
        `http://localhost:2000/user/DelApplied/${id}`,
        {
          jobId: jobId,
        },
        {
          headers: { Authorization: UserAuthentication },
        }
      );
      console.log(res.data);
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
    <div className="min-h-screen w-screen bg-black text-white p-6 font-sans">
      <h1 className="text-2xl font-bold mb-6 border-b border-gray-600 pb-2">
        📋 All Applied Jobs
      </h1>

      {appliedJobs.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {appliedJobs.map((job, index) => (
            <div
              key={index}
              className="bg-gray-900 p-5 rounded-lg border border-gray-700 shadow-lg hover:shadow-xl hover:border-purple-500 transition-all duration-300"
            >
              <h2 className="text-lg font-bold mb-1">{job.jobName}</h2>
              <p className="text-sm text-gray-400">{job.company.companyName}</p>
              <p className="text-sm text-gray-400">{job.jobType}</p>
              <p className="text-sm text-gray-400">
                Skills: {job.Skills?.join(", ")}
              </p>
              <p className="text-sm text-gray-400">💰 {job.Salary}</p>
              <p className="text-sm text-gray-400">📍 {job.Location}</p>
              <p className="text-sm text-gray-400">
                Openings: {job.numberOfOpening}
              </p>
              <p className="text-sm text-gray-400">
                Requirements: {job.requirements}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Deadline: {job.deadline}
              </p>
              <button onClick={() => delApplied(job._id)}>Del Applied</button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No jobs applied yet.</p>
      )}
    </div>
  );
}
