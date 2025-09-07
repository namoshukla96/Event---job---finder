import React, { useContext } from "react";
import { Context } from "../../Context";
import { FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function UserProfile() {
  const { user } = useContext(Context);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500 text-xl">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-lg w-full">
        <Link to={`/updateProfile/${user._id}`}>
          <FaEdit />
        </Link>
        {/* Avatar */}
        <div className="flex flex-col items-center">
          <img
            src={user?.avatar?.url}
            alt={user.username}
            className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-md object-cover"
          />
          <h1 className="mt-4 text-2xl font-bold text-gray-800">
            {user.username}
          </h1>
          <p className="text-gray-500">{user.email}</p>
          <p className="text-gray-500">{user.phone}</p>
        </div>

        {/* About */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">About</h2>
          <p className="text-gray-600">
            {user.about || "No description available."}
          </p>
        </div>

        {/* Skills */}
        {user.skills?.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm bg-blue-100 text-blue-600 font-medium rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Resume/PDF */}
        {user?.resume?.url && (
          <div className="mt-6 text-center">
            <a
              href={user?.resume?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow hover:opacity-90 transition"
            >
              View Resume
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
