"use client";
import React, { useEffect } from "react";

export default function AllJobs() {
  const [alljobs, setAllJobs] = useState([]);
  const AllJobs = async () => {
    try {
      const res = await axios.get(`http://localhost:2000/job/AllJobs/${id}`);
      setAllJobs(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    AllJobs();
  }, []);
  return (
    <div className="space-y-4 mt-6">
      <h2 className="text-xl font-semibold text-white">
        📋 Event Management Jobs
      </h2>
      {alljobs.map((job) => (
        <div
          key={job.id}
          className="bg-white/10 border border-white p-4 rounded-md"
        >
          <div style={jobTitleStyle}>{job.jobName}</div>
          <div style={companyStyle}>{job.company}</div>
          <div style={companyStyle}>{job.jobType}</div>
          <div style={companyStyle}>{job.Skills.join(",")}</div>
          <div style={companyStyle}>{job.Salary}</div>
          <div style={companyStyle}>{job.Location}</div>
          <div style={companyStyle}>{job.numberOfOpening}</div>
          <div style={companyStyle}>{job.requirements}</div>

          <div style={dateStyle}>Dead Line{job.deadline}</div>
        </div>
      ))}
    </div>
  );
}
