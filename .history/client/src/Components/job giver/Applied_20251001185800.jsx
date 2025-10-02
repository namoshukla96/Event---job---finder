import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import { Link, useNavigate, useParams } from "react-router-dom";
import { RiChatVoiceAiFill } from "react-icons/ri";
import Navbar from "./Navbar";

const Applied = () => {
  const { Authentication } = useContext(Context);
  const [appliedUsers, setAppliedUsers] = useState([]);
  const [jobname, setJobname] = useState(null);
  const [loading, setLoading] = useState(true);

  const { id } = useParams();
  const navigate = useNavigate();

  const sendMembers = async (user) => {
    try {
      await axios.put(
        `http://localhost:2000/company/members/${id}`,
        { userId: user },
        { headers: { Authorization: Authentication } }
      );
    } catch (error) {
      console.log(error);
    }
  };

  const acceptUser = async (userId) => {
    try {
      await axios.put(
        `http://localhost:2000/company/acceptUser/${id}`,
        { userId },
        { headers: { Authorization: Authentication } }
      );
      setAppliedUsers((prev) =>
        prev.map((user) =>
          user?._id === userId ? { ...user, status: "accepted" } : user
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const rejectUser = async (userId) => {
    try {
      await axios.put(
        `http://localhost:2000/company/rejectUser/${id}`,
        { userId },
        { headers: { Authorization: Authentication } }
      );
      setAppliedUsers((prev) =>
        prev.map((user) =>
          user?._id === userId ? { ...user, status: "rejected" } : user
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    axios
      .get(`http://localhost:2000/company/companyAppliedJobs/${id}`, {
        headers: { Authorization: Authentication },
      })
      .then((res) => {
        setAppliedUsers(res.data.jobs[0]?.applied || []);
        setJobname(res.data.jobs[0]?.jobName);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, Authentication]);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#e0e5ec]">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-lg font-medium text-indigo-700">
            Fetching applications...
          </p>
        </div>
      </div>
    );

  if (!appliedUsers || appliedUsers.length === 0)
    return (
      <div className="min-h-screen bg-[#e0e5ec]">
        <Navbar />
        <div className="flex justify-center items-center h-[90vh]">
          <div className="text-center p-8 rounded-3xl shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] bg-[#e0e5ec] max-w-md">
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              🚀 No Applications Yet
            </h3>
            <p className="text-gray-500">
              Looks like no one has applied for this job position yet.
            </p>
          </div>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#e0e5ec]">
      <Navbar />
      <div className="max-w-5xl mx-auto py-12 px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-3">
            Job Applications
          </h2>
          <p className="text-gray-600">
            {appliedUsers?.length} candidate
            {appliedUsers?.length !== 1 ? "s" : ""} applied for{" "}
            <span className="font-semibold text-indigo-600">{jobname}</span>
          </p>
        </div>

        <ul className="space-y-8">
          {appliedUsers.map((user, index) => (
            <li
              key={index}
              className="p-6 rounded-2xl bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition-transform transform hover:-translate-y-1 duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                {/* User Info */}
                <div
                  onClick={() => user?._id && navigate(`/profile/${user._id}`)}
                  className="flex items-center mb-5 md:mb-0 cursor-pointer group"
                >
                  <img
                    src={user?.avatar?.url || "https://via.placeholder.com/150"}
                    alt={user?.username || "User"}
                    className="w-16 h-16 rounded-full object-cover border-2 border-indigo-200 group-hover:border-indigo-400 transition mr-5"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                      {user?.username || "Unknown User"}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {user?.email || "No email provided"}
                    </p>
                    <p className="text-gray-400 text-sm italic">{jobname}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={() => acceptUser(user?._id)}
                    disabled={user?.status === "accepted"}
                    className={`px-5 py-2 rounded-lg font-medium transition transform hover:scale-105 ${
                      user?.status === "accepted"
                        ? "bg-green-200 text-green-700 cursor-not-allowed shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff]"
                        : "bg-green-500 hover:bg-green-400 text-white shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff]"
                    }`}
                  >
                    ✅ {user?.status === "accepted" ? "Accepted" : "Accept"}
                  </button>

                  <button
                    onClick={() => rejectUser(user?._id)}
                    disabled={user?.status === "rejected"}
                    className={`px-5 py-2 rounded-lg font-medium transition transform hover:scale-105 ${
                      user?.status === "rejected"
                        ? "bg-red-200 text-red-700 cursor-not-allowed shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff]"
                        : "bg-red-500 hover:bg-red-400 text-white shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff]"
                    }`}
                  >
                    ❌ {user?.status === "rejected" ? "Rejected" : "Reject"}
                  </button>

                  <button
                    onClick={() =>
                      user?._id && navigate(`/profile/${user._id}`)
                    }
                    className="px-5 py-2 rounded-lg font-medium bg-indigo-500 hover:bg-indigo-400 text-white shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] transition transform hover:scale-105"
                  >
                    👤 Profile
                  </button>
                </div>
              </div>

              {/* Chat Button */}
              <div className="mt-4">
                <Link
                  to={`/chat/${user._id}/User`}
                  onClick={() => sendMembers(user._id)}
                  className="flex items-center justify-center w-full gap-2 px-5 py-2 rounded-lg font-medium bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-400 hover:to-purple-400 shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] transition"
                >
                  <RiChatVoiceAiFill className="text-2xl" />
                  Start Chat
                </Link>
              </div>

              {/* Status */}
              {user?.status && (
                <div
                  className={`mt-4 p-2 rounded-lg text-center font-medium ${
                    user?.status === "accepted"
                      ? "bg-green-50 text-green-600 border border-green-200 shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff]"
                      : "bg-red-50 text-red-600 border border-red-200 shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff]"
                  }`}
                >
                  Application {user?.status}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Applied;
