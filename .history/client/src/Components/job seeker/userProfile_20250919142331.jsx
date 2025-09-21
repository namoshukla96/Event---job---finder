import React, { useContext } from "react";
import { Context } from "../../Context";
import { FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function UserProfile() {
  const { user } = useContext(Context);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen text-blue-300 text-xl animate-pulse">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-indigo-950 to-gray-900 p-6 relative overflow-hidden">
      {/* Glow background circles */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-[160px] opacity-20 animate-pulse" />

      {/* Profile Card */}
      <div className="relative z-10 bg-blue-900/40 backdrop-blur-xl border border-blue-800/50 shadow-xl rounded-2xl p-8 max-w-lg w-full text-center">
        {/* Edit Button */}
        <Link
          to={`/updateProfile/${user._id}`}
          className="absolute top-4 right-4 text-cyan-400 hover:text-cyan-300 transition"
        >
          <FaEdit size={22} />
        </Link>

        {/* Avatar */}
        <div className="flex flex-col items-center">
          <img
            src={user?.avatar?.url}
            alt={user.username}
            className="w-32 h-32 rounded-full border-4 border-cyan-400 shadow-lg object-cover"
          />
          <h1 className="mt-4 text-2xl font-bold text-white">
            {user.username}
          </h1>
          <p className="text-blue-200">{user.email}</p>
          <p className="text-blue-300">{user.phone}</p>
        </div>

        {/* About */}
        <div className="mt-6 text-left">
          <h2 className="text-lg font-semibold text-cyan-400 mb-2">About</h2>
          <p className="text-blue-200">
            {user.about || "No description available."}
          </p>
        </div>

        {/* Skills */}
        {user.skills?.length > 0 && (
          <div className="mt-6 text-left">
            <h2 className="text-lg font-semibold text-cyan-400 mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm bg-gradient-to-r from-cyan-500/20 to-purple-500/20 
                             text-cyan-300 font-medium rounded-full border border-cyan-600/30 shadow-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Resume */}
        {user?.resume?.url && (
          <div className="mt-8">
            <a
              href={user?.resume?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 
                         text-white font-semibold rounded-xl shadow-lg hover:shadow-cyan-500/40 
                         hover:scale-105 transition-transform duration-300"
            >
              View Resume
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
