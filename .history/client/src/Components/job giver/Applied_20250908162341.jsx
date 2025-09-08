import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import { Navigate, useNavigate, useParams } from "react-router-dom";

const Applied = () => {
  const { Authentication } = useContext(Context);

  const [appliedUsers, setAppliedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();
  const acceptUser = async () => {
    const res = await axios.put(
      `http://localhost:2000/company/acceptUser/${id}`,
      { userId: user._id },
      {
        headers: { Authorization: Authentication },
      }
    );
  };
  const rejectUser = async () => {
    const res = await axios.put(
      `http://localhost:2000/company/rejectUser/${id}`,
      { userId: user._id },
      {
        headers: { Authorization: Authentication },
      }
    );
  };
  useEffect(() => {
    axios
      .get(`http://localhost:2000/company/companyAppliedJobs/${id}`, {
        headers: {
          Authorization: Authentication,
        },
      })
      .then((res) => {
        setAppliedUsers(res.data.jobs[0]?.applied || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, Authentication]);

  const handleApplicationAction = (userId, action) => {
    setProcessing((prev) => ({ ...prev, [userId]: true }));

    // Simulate API call
    setTimeout(() => {
      setAppliedUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId ? { ...user, status: action } : user
        )
      );
      setProcessing((prev) => ({ ...prev, [userId]: false }));
    }, 1000);
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg font-medium text-blue-200">
            Loading applications...
          </p>
        </div>
      </div>
    );

  if (appliedUsers.length === 0)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="text-center p-8 bg-blue-900/30 backdrop-blur-sm rounded-2xl border border-blue-700/50 shadow-2xl">
          <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center rounded-full bg-blue-800/20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">
            No Applications Yet
          </h3>
          <p className="text-blue-200">
            No job seekers have applied to this position yet.
          </p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Job Applications
          </h2>
          <p className="text-blue-200 text-lg">
            {appliedUsers.length} candidate
            {appliedUsers.length !== 1 ? "s have" : " has"} applied for this
            position
          </p>
        </div>

        <ul className="space-y-6">
          {appliedUsers.map((user, index) => (
            <li
              key={user._id}
              className="p-6 rounded-2xl bg-gradient-to-r from-blue-900/60 to-indigo-900/60 backdrop-blur-sm border border-blue-700/30 shadow-2xl transition-all duration-300 hover:scale-[1.02]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-1 mb-4 md:mb-0">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-4">
                      <div className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center text-white font-bold text-lg">
                        {user.username
                          ? user.username.charAt(0).toUpperCase()
                          : "U"}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {user.username}
                      </h3>
                      <div className="flex flex-wrap mt-2">
                        <p className="text-blue-200 flex items-center mr-4 mb-2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 mr-1 text-blue-400"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                          </svg>
                          {user.email}
                        </p>
                        {user.phone && (
                          <p className="text-blue-200 flex items-center mr-4 mb-2">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5 mr-1 text-blue-400"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path
                                fillRule="evenodd"
                                d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z"
                                clipRule="evenodd"
                              />
                            </svg>
                            {user.phone}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() =>
                      handleApplicationAction(user._id, "accepted")
                    }
                    disabled={
                      processing[user._id] || user.status === "accepted"
                    }
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center
                              ${
                                user.status === "accepted"
                                  ? "bg-green-700 text-white cursor-default"
                                  : processing[user._id]
                                  ? "bg-blue-700 text-blue-200 cursor-not-allowed"
                                  : "bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-500 hover:to-emerald-500 shadow-lg hover:shadow-green-500/30"
                              }`}
                  >
                    {processing[user._id] ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Processing
                      </>
                    ) : user.status === "accepted" ? (
                      <>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 mr-1"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Accepted
                      </>
                    ) : (
                      <>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 mr-1"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Accept
                      </>
                    )}
                  </button>

                  <button
                    onClick={() =>
                      handleApplicationAction(user._id, "rejected")
                    }
                    disabled={
                      processing[user._id] || user.status === "rejected"
                    }
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center
                              ${
                                user.status === "rejected"
                                  ? "bg-red-800 text-white cursor-default"
                                  : processing[user._id]
                                  ? "bg-blue-700 text-blue-200 cursor-not-allowed"
                                  : "bg-gradient-to-r from-red-600 to-rose-600 text-white hover:from-red-500 hover:to-rose-500 shadow-lg hover:shadow-red-500/30"
                              }`}
                  >
                    {user.status === "rejected" ? (
                      <>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 mr-1"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Rejected
                      </>
                    ) : (
                      <>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 mr-1"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Reject
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => navigate(`/profile/${user?._id}`)}
                    className="px-4 py-2 rounded-lg font-medium bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 shadow-lg hover:shadow-blue-500/30 transition-all duration-300 flex items-center"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-1"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Profile
                  </button>
                </div>
              </div>

              {user.status && (
                <div
                  className={`mt-4 p-2 rounded-lg text-center font-medium ${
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
