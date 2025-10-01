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
      const res = await axios.put(
        `http://localhost:2000/company/members/${id}`,
        { userId: user },

        { headers: { Authorization: Authentication } }
      );
    } catch (error) {
      console.log(error);
    }
  };

  // ✅ Accept User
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

  // ✅ Reject User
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

  // ✅ Fetch Applied Users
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

  // ✅ Loading State
  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-600">
            Loading applications...
          </p>
        </div>
      </div>
    );

  // ✅ Empty State
  if (!appliedUsers || appliedUsers.length === 0)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="text-center p-6 rounded-2xl shadow-inner bg-white max-w-md">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            No Applications Yet
          </h3>
          <p className="text-gray-500">
            No job seekers have applied to this position yet.
          </p>
        </div>
      </div>
    );

  // ✅ Render Users
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <Navbar />
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Job Applications
          </h2>
          <p className="text-gray-500">
            {appliedUsers?.length} candidate
            {appliedUsers?.length !== 1 ? "s" : ""} applied for this position
          </p>
        </div>

        <ul className="space-y-6">
          {appliedUsers.map((user, index) => (
            <li
              key={index}
              className="p-6 rounded-2xl bg-white shadow-[8px_8px_16px_#d1d5db,-8px_-8px_16px_#ffffff] hover:shadow-[4px_4px_12px_#d1d5db,-4px_-4px_12px_#ffffff] transition"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                {/* User Info */}
                <div
                  onClick={() => user?._id && navigate(`/profile/${user._id}`)}
                  className="flex items-center mb-4 md:mb-0 cursor-pointer"
                >
                  <img
                    src={user?.avatar?.url || "https://via.placeholder.com/150"}
                    alt={user?.username || "User"}
                    className="w-14 h-14 rounded-full object-cover shadow-inner mr-4"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {user?.username || "Unknown User"}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {user?.email || "No email provided"}
                    </p>
                    <p className="text-gray-400 text-sm">{jobname}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={() => acceptUser(user?._id)}
                    disabled={user?.status === "accepted"}
                    className={`px-4 py-2 rounded-xl font-medium shadow-inner transition ${
                      user?.status === "accepted"
                        ? "bg-green-300 text-gray-700 cursor-not-allowed"
                        : "bg-green-400 hover:bg-green-300 text-white"
                    }`}
                  >
                    ✅ {user?.status === "accepted" ? "Accepted" : "Accept"}
                  </button>

                  <button
                    onClick={() => rejectUser(user?._id)}
                    disabled={user?.status === "rejected"}
                    className={`px-4 py-2 rounded-xl font-medium shadow-inner transition ${
                      user?.status === "rejected"
                        ? "bg-red-300 text-gray-700 cursor-not-allowed"
                        : "bg-red-400 hover:bg-red-300 text-white"
                    }`}
                  >
                    ❌ {user?.status === "rejected" ? "Rejected" : "Reject"}
                  </button>

                  <button
                    onClick={() =>
                      user?._id && navigate(`/profile/${user._id}`)
                    }
                    className="px-4 py-2 rounded-xl font-medium bg-blue-400 hover:bg-blue-300 text-white shadow-inner"
                  >
                    👤 Profile
                  </button>
                </div>
              </div>
              <Link
                to={`/chat/${user._id}/User`}
                className="relative z-10 w-full px-4 py-2 rounded-lg  font-medium hover:opacity-90 transition"
                onClick={() => sendMembers(user._id)}
              >
                <RiChatVoiceAiFill className="text-[5vh]" />
              </Link>
              {/* Status */}
              {user?.status && (
                <div
                  className={`mt-3 p-2 rounded-xl text-center font-medium shadow-inner ${
                    user?.status === "accepted"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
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
