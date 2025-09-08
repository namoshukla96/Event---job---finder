import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import { useParams } from "react-router-dom";

const Applied = () => {
  const { Authentication } = useContext(Context);

  const [appliedUsers, setAppliedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    axios
      .get(`http://localhost:2000/company/companyAppliedJobs/${id}`, {
        headers: {
          Authorization: Authentication,
        },
      })
      .then((res) => {
        setAppliedUsers(res.data.jobs[0]?.applied || []);
        console.log(res.data.jobs[0]?.applied);

        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, Authentication]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-medium text-gray-500 animate-pulse">
          Loading applications...
        </p>
      </div>
    );

  if (appliedUsers.length == 0)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-medium text-gray-500">
          No job seekers have applied yet.
        </p>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto mt-12 p-8 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-blue-600 mb-6 text-center">
        Job Seekers Who Applied
      </h2>
      <ul className="space-y-6">
        {appliedUsers.map((user) => (
          <li
            key={user._id}
            className="p-6 rounded-xl shadow-md bg-gradient-to-r from-blue-50 to-indigo-50 hover:shadow-lg transition duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {user.username}
                </h3>
                <p className="text-gray-600">📧 {user.email}</p>
                <p className="text-gray-600">📞 {user.phone || "N/A"}</p>
              </div>
              <div className="mt-4 sm:mt-0">
                <button className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
                  View Profile
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Applied;
