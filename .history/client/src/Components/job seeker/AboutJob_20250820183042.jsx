import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Context } from "../../Context";

function AboutJob() {
  const [job, setJob] = useState({});
  const { id } = useParams();
  const { applyJob } = useContext(Context);

  const getJob = async () => {
    try {
      const res = await axios.get(`http://localhost:2000/job/getById/${id}`);
      setJob(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getJob();
  }, [id]);

  if (!job) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500 text-lg">
        Loading job details...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-lg rounded-2xl p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">{job.jobName}</h1>
      <p className="text-gray-600 mb-6">{job.description}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <h2 className="font-semibold text-gray-800">Type</h2>
          <p className="text-gray-600">{job.jobType}</p>
        </div>
        <div>
          <h2 className="font-semibold text-gray-800">Location</h2>
          <p className="text-gray-600">{job.Location}</p>
        </div>
        <div>
          <h2 className="font-semibold text-gray-800">Salary</h2>
          <p className="text-green-600 font-medium">₹{job.Salary}</p>
        </div>
        <div>
          <h2 className="font-semibold text-gray-800">Deadline</h2>
          <p className="text-red-500">{job.deadline}</p>
        </div>
        <div>
          <h2 className="font-semibold text-gray-800">Openings</h2>
          <p className="text-gray-600">{job.numberOfOpening}</p>
        </div>
        <div>
          <h2 className="font-semibold text-gray-800">Requirements</h2>
          <p className="text-gray-600">{job.requirements}</p>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="font-semibold text-gray-800 mb-2">Skills Required</h2>
        {job.Skills && job.Skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {job.Skills.map((skill, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No skills listed</p>
        )}
      </div>

      <div className="mt-6">
        <h2 className="font-semibold text-gray-800">Company</h2>
        <p className="text-gray-600">{job.company?.companyName}</p>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => applyJob(job._id)}
          className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default AboutJob;
