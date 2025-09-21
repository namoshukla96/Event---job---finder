import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import { Link, useNavigate, useParams } from "react-router-dom";

const Applied = () => {
  const { Authentication } = useContext(Context);
  const [appliedUsers, setAppliedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ Accept User
  const acceptUser = async (userId) => {
    try {
      await axios.put(
        `http://localhost:2000/company/acceptUser/${id}`,
        { userId },
        { headers: { Authorization: Authentication } }
      );

      // update only the accepted user status
      setAppliedUsers((prev) =>
        prev.map((user) =>
          user._id === userId ? { ...user, status: "accepted" } : user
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

      // update only the rejected user status
      setAppliedUsers((prev) =>
        prev.map((user) =>
          user._id === userId ? { ...user, status: "rejected" } : user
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
        setAppliedUsers(res.data.jobs[0] || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, Authentication]);

  // ✅ Loading State
  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-900">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg font-medium text-blue-200">
            Loading applications...
          </p>
        </div>
      </div>
    );

  // ✅ Empty State
  if (appliedUsers?.applied.length === 0)
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-900">
        <div className="text-center p-6 bg-blue-900/20 rounded-xl">
          <h3 className="text-2xl font-bold text-white mb-2">
            No Applications Yet
          </h3>
          <p className="text-blue-300">
            No job seekers have applied to this position yet.
          </p>
        </div>
      </div>
    );

  // ✅ Render Users
  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-2">
            Job Applications
          </h2>
          <p className="text-blue-300">
            {appliedUsers?.applied.length} candidate
            {appliedUsers?.applied.length !== 1 ? "s" : ""} applied for this
            position
          </p>
        </div>

        <ul className="space-y-6">
          {appliedUsers.applied.map((user) => (
            <li
              key={user._id}
              className="p-6 rounded-xl bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-700/30 shadow-md hover:shadow-lg transition"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                {/* User Info */}
                <Link to={`/profile/${user?.applied._id}`}>
                  {" "}
                  <div className="flex items-center mb-4 md:mb-0">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg mr-4">
                      {user.applied.username
                        ? user.applied.username.charAt(0).toUpperCase()
                        : "U"}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {user.username}
                      </h3>
                      <p className="text-blue-300 text-sm">
                        {user.applied.email}
                      </p>
                      <p className="text-blue-300 text-sm">{user.jobName}</p>
                    </div>
                  </div>
                </Link>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={() => acceptUser(user._id)}
                    disabled={user.status === "accepted"}
                    className={`px-4 py-2 rounded-lg font-medium flex items-center ${
                      user.status === "accepted"
                        ? "bg-green-700 text-white cursor-not-allowed"
                        : "bg-green-600 hover:bg-green-500 text-white"
                    }`}
                  >
                    ✅ {user.status === "accepted" ? "Accepted" : "Accept"}
                  </button>

                  <button
                    onClick={() => rejectUser(user._id)}
                    disabled={user.status === "rejected"}
                    className={`px-4 py-2 rounded-lg font-medium flex items-center ${
                      user.status === "rejected"
                        ? "bg-red-700 text-white cursor-not-allowed"
                        : "bg-red-600 hover:bg-red-500 text-white"
                    }`}
                  >
                    ❌ {user.status === "rejected" ? "Rejected" : "Reject"}
                  </button>

                  <button
                    onClick={() => navigate(`/profile/${user._id}`)}
                    className="px-4 py-2 rounded-lg font-medium bg-blue-600 hover:bg-blue-500 text-white"
                  >
                    👤 Profile
                  </button>
                </div>
              </div>

              {/* Status */}
              {user.status && (
                <div
                  className={`mt-3 p-2 rounded-lg text-center font-medium ${
                    user.status === "accepted"
                      ? "bg-green-900/30 text-green-300"
                      : "bg-red-900/30 text-red-300"
                  }`}
                >
                  Application {user.status}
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
