import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Context } from "../../Context";

const YourJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { Authentication } = useContext(Context);
  useEffect(() => {
    // Replace with your actual API endpoint
    axios
      .get(`http://localhost:2000/company/getCompAllJobs/${id}`, {
        headers: { Authorization: Authentication },
      })
      .then((res) => {
        setJobs(res.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (jobs.length === 0) return <p>No jobs posted yet.</p>;

  return (
    <div
      style={{
        maxWidth: 700,
        margin: "40px auto",
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
        padding: 32,
      }}
    >
      <h2 style={{ color: "#4f8cff", marginBottom: 20 }}>Your Posted Jobs</h2>
      <ul>
        {jobs.map((job) => (
          <li
            key={job._id}
            style={{
              marginBottom: 18,
              padding: 10,
              borderBottom: "1px solid #eee",
            }}
          >
            <strong>{job.jobName}</strong> <br />
            <span>Type: {job.jobType}</span> <br />
            <span>Location: {job.Location}</span> <br />
            <span>Salary: {job.Salary}</span> <br />
            <span>Deadline: {job.deadline}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default YourJobs;
