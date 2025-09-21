import React, { useContext } from "react";
import { Context } from "../../Context";
import { FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function UserProfile() {
  const { user } = useContext(Context);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-300 text-xl bg-[#0d2038]">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0d2038] to-[#122a47] p-6">
      <div
        className="relative w-full max-w-lg p-8 rounded-3xl shadow-2xl 
        bg-white/10 backdrop-blur-lg border border-white/20 text-white"
      >
        {/* Edit Button */}
        <Link
          to={`/updateProfile/${user._id}`}
          className="absolute top-4 right-4 bg-[#53eafd] text-[#0d2038] p-2 rounded-full shadow hover:bg-white transition"
        >
          <FaEdit />
        </Link>

        {/* Avatar */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <img
              src={user?.avatar?.url}
              alt={user.username}
              className="w-32 h-32 rounded-full object-cover border-4 border-[#53eafd] shadow-xl"
            />
            <div className="absolute inset-0 rounded-full animate-pulse border-4 border-[#53eafd]/40"></div>
          </div>
          <h1 className="mt-4 text-2xl font-bold">{user.username}</h1>
          <p className="text-[#53eafd]">{user.email}</p>
          <p className="text-gray-300">{user.phone}</p>
        </div>

        {/* About */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-[#53eafd] mb-2">About</h2>
          <p className="text-gray-200">
            {user.about || "No description available."}
          </p>
        </div>

        {/* Skills */}
        {user.skills?.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-[#53eafd] mb-2">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm bg-[#53eafd]/20 text-[#53eafd] border border-[#53eafd]/40 rounded-full shadow hover:bg-[#53eafd] hover:text-[#0d2038] transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Resume */}
        {user?.resume?.url && (
          <div className="mt-8 text-center">
            <a
              href={user.resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-[#53eafd] to-blue-400 text-[#0d2038] font-semibold shadow hover:opacity-90 transition"
            >
              View Resume
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
