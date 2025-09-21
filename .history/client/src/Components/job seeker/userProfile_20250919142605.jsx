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
    <div className="min-h-screen flex items-center justify-center bg-[#0d2038] p-6">
      <div
        className="relative w-full max-w-lg p-8 rounded-3xl 
        bg-[#0d2038] text-white 
        shadow-[10px_10px_20px_#091528,-10px_-10px_20px_#132b53]"
      >
        {/* Edit Button */}
        <Link
          to={`/updateProfile/${user._id}`}
          className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full 
          bg-[#0d2038] shadow-[5px_5px_10px_#091528,-5px_-5px_10px_#132b53] 
          text-[#53eafd] hover:text-white transition"
        >
          <FaEdit />
        </Link>

        {/* Avatar */}
        <div className="flex flex-col items-center">
          <div
            className="w-32 h-32 rounded-full p-2 
            bg-[#0d2038] shadow-[8px_8px_16px_#091528,-8px_-8px_16px_#132b53]"
          >
            <img
              src={user?.avatar?.url}
              alt={user.username}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <h1 className="mt-4 text-2xl font-bold">{user.username}</h1>
          <p className="text-[#53eafd]">{user.email}</p>
          <p className="text-gray-400">{user.phone}</p>
        </div>

        {/* About */}
        <div
          className="mt-8 p-4 rounded-2xl 
          bg-[#0d2038] shadow-[inset_6px_6px_12px_#091528,inset_-6px_-6px_12px_#132b53]"
        >
          <h2 className="text-lg font-semibold text-[#53eafd] mb-2">About</h2>
          <p className="text-gray-300">
            {user.about || "No description available."}
          </p>
        </div>

        {/* Skills */}
        {user.skills?.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-[#53eafd] mb-3">
              Skills
            </h2>
            <div className="flex flex-wrap gap-3">
              {user.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 text-sm rounded-full 
                  bg-[#0d2038] shadow-[5px_5px_10px_#091528,-5px_-5px_10px_#132b53] 
                  text-[#53eafd] hover:shadow-[inset_5px_5px_10px_#091528,inset_-5px_-5px_10px_#132b53] transition"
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
              className="inline-block px-6 py-3 rounded-full 
              bg-[#0d2038] shadow-[5px_5px_10px_#091528,-5px_-5px_10px_#132b53] 
              text-[#53eafd] font-semibold hover:text-white hover:shadow-[inset_5px_5px_10px_#091528,inset_-5px_-5px_10px_#132b53] transition"
            >
              View Resume
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
