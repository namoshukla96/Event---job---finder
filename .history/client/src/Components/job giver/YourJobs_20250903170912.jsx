import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Context } from "../../Context";
import { motion } from "framer-motion";

const YourJobs = () => {
  const [jobs, setJobs] = useState([]);
  // const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { Authentication } = useContext(Context);

  useEffect(() => {
    axios
      .get(`http://localhost:2000/company/getCompAllJobs/${id}`, {
        headers: { Authorization: Authentication },
      })
      .then((res) => {
        setJobs(res.data || []);
        // setLoading(false);
      })
      .catch((res) => {
        console.log(res.error);
      });
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen text-lg font-semibold text-gray-600">
        Loading jobs...
      </div>
    );

  if (jobs.length === 0)
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500 text-lg">
        No jobs posted yet.
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-6 text-center">
        Your Posted Jobs
      </h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {jobs.map((job, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 bg-white rounded-2xl shadow-md hover:shadow-lg border border-gray-100"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {job.jobName}
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                <span className="font-medium text-gray-700">Type:</span>{" "}
                <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-600 font-medium">
                  {job.jobType}
                </span>
              </p>
              <p>
                <span className="font-medium text-gray-700">Location:</span>{" "}
                {job.Location}
              </p>
              <p>
                <span className="font-medium text-gray-700">Salary:</span>{" "}
                <span className="text-green-600 font-medium">
                  ₹{job.Salary}
                </span>
              </p>
              <p>
                <span className="font-medium text-gray-700">Deadline:</span>{" "}
                <span className="text-red-500">{job.deadline}</span>
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default YourJobs;
