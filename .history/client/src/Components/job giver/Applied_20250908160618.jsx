import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import { useParams } from "react-router-dom";

const Applied = () => {
  const { Authentication } = useContext(Context);
  const [appliedUsers, setAppliedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    axios
      .get(`http://localhost:2000/company/companyAppliedJobs/${id}`, {
        headers: { Authorization: Authentication },
      })
      .then((res) => {
        const allApplicants =
          res.data.jobs?.flatMap((job) => job.applied) || [];
        setAppliedUsers(allApplicants);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, Authentication]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-b from-gray-900 to-blue-950">
        <p className="text-lg font-medium text-blue-300 animate-pulse">
          Loading applications...
        </p>
      </div>
    );

  if (appliedUsers.length === 0)
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-b from-gray-900 to-blue-950">
        <p className="text-lg font-medium text-blue-300">
          No job seekers have applied yet.
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-950 to-black p-8">
      <div className="max-w-5xl mx-auto bg-blue-950/40 backdrop-blur-md rounded-2xl shadow-xl border border-blue-800/30 p-10">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-blue-400 mb-10 text-center animate-fade-in">
          👩‍💻 Job Seekers Who Applied
        </h2>

        {/* List of Users */}
        <ul className="space-y-6">
          {appliedUsers.map((user, index) => (
            <li
              key={user._id}
              className="p-6 rounded-xl bg-gradient-to-r from-blue-800/40 to-indigo-900/40 
                         border border-blue-700/30 shadow-md hover:shadow-blue-900/50 
                         transform transition-all duration-300 hover:scale-[1.02] opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                {/* User Info */}
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {user.username}
                  </h3>
                  <p className="text-blue-300">📧 {user.email}</p>
                  <p className="text-blue-400">📞 {user.phone || "N/A"}</p>
                </div>

                {/* Action */}
                <div className="mt-4 sm:mt-0">
                  <button className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition">
                    View Profile
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Applied;
