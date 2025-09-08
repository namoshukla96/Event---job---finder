import React, { useEffect, useState } from "react";
import axios from "axios";

const AppliedUsers = ({ jobId }) => {
  const [appliedUsers, setAppliedUsers] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/jobs/${jobId}`)
      .then((res) => {
        setAppliedUsers(res.data.job?.applied || []);
        console.log("Applied Users:", res.data.job?.applied);
      })
      .catch((err) => console.error(err));
  }, [jobId]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black p-10">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Job Applications</h1>
        <p className="text-blue-200 text-lg">
          {appliedUsers.length} candidate
          {appliedUsers.length !== 1 ? "s have" : " has"} applied for this
          position
        </p>
      </div>

      {/* User Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {appliedUsers.map((user) => (
          <div
            key={user._id}
            className="p-6 rounded-2xl bg-gradient-to-r from-blue-900/60 to-indigo-900/60 
                       backdrop-blur-sm border border-blue-700/30 shadow-2xl 
                       transition-all duration-300 hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4 mb-6">
              <img
                src={user.avatar?.url}
                alt={user.username}
                className="w-16 h-16 rounded-full border-2 border-blue-400 shadow-md"
              />
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {user.username}
                </h2>
                <p className="text-blue-300 text-sm">{user.email}</p>
              </div>
            </div>

            <p className="text-gray-300 mb-4">{user.about}</p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {user.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-sm rounded-full bg-blue-700/30 text-blue-200 border border-blue-500/30"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Resume Link */}
            <div className="mb-6">
              <a
                href={user.resume?.url}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-sm font-medium text-white bg-blue-600 px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
              >
                View Resume
              </a>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between">
              <button className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white shadow-md transition">
                Accept
              </button>
              <button className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white shadow-md transition">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppliedUsers;
