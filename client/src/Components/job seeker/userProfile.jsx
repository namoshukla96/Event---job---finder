import React, { useContext, useEffect, useState } from "react";
import { Context } from "../../Context";
import { FaEdit } from "react-icons/fa";
import UserNavbar from "./UserNavbar";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

export default function UserProfile() {
  const { user } = useContext(Context);
  const [User, setUser] = useState({});
  const { id } = useParams();

  const getUserById = async () => {
    const res = await axios.get(`http://localhost:2000/user/getUserById/${id}`);
    setUser(res.data);
    console.log(res.data);
  };

  useEffect(() => {
    getUserById();
  }, []);

  return (
    <div className="min-h-screen  bg-[#e0e5ec] ">
      <UserNavbar />
      <div className="flex p-6  items-center justify-center">
        <div
          className="relative w-full max-w-lg p-8 rounded-3xl text-[#333]
        bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff]"
        >
          {/* Edit Button */}
          {user && (
            <Link
              to={`/updateUserProfile/${user._id}`}
              className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full
          bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
          text-[#6c63ff] hover:text-[#00bfa6] transition"
            >
              <FaEdit />
            </Link>
          )}

          {/* Avatar */}
          <div className="flex flex-col items-center">
            <div
              className="w-32 h-32 rounded-full p-2 
            bg-[#e0e5ec] shadow-[8px_8px_16px_#c3c7ce,-8px_-8px_16px_#ffffff]"
            >
              <img
                src={user?.avatar?.url || User?.avatar?.url}
                alt={user?.avatar?.url || User?.avatar?.url}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <h1 className="mt-4 text-2xl font-bold">{User.username}</h1>
            <p className="text-[#6c63ff]">{User.email}</p>
            <p className="text-gray-600">{User.phone}</p>
          </div>

          {/* About */}
          <div
            className="mt-8 p-4 rounded-2xl 
          bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]"
          >
            <h2 className="text-lg font-semibold text-[#00bfa6] mb-2">About</h2>
            <p className="text-gray-700">
              {User.about || "No description available."}
            </p>
          </div>

          {/* Skills */}
          {User.skills?.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-[#00bfa6] mb-3">
                Skills
              </h2>
              <div className="flex flex-wrap gap-3">
                {User.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 text-sm rounded-full select-none
                  bg-[#e0e5ec] shadow-[5px_5px_10px_#c3c7ce,-5px_-5px_10px_#ffffff]
                  text-[#6c63ff] font-medium
                  hover:shadow-[inset_5px_5px_10px_#c3c7ce,inset_-5px_-5px_10px_#ffffff] transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Resume */}
          {User?.resume?.url && (
            <div className="mt-8 text-center">
              <a
                href={User.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 rounded-full
              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
              text-[#00bfa6] font-semibold hover:text-[#6c63ff]
              hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition"
              >
                View Resume
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
