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
    // Replace with your actual API endpoint
    axios
      .get(`http://localhost:2000/company/companyAppliedJobs/${id}`, {
        headers: {
          Authorization: Authentication,
        },
      })
      .then((res) => {
        setAppliedUsers(res.data.jobs.applied || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (appliedUsers.length === 0) return <p>No job seekers have applied yet.</p>;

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
      <h2 style={{ color: "#4f8cff", marginBottom: 20 }}>
        Job Seekers Who Applied
      </h2>
      <ul>
        {appliedUsers.map((user) => (
          <li
            key={user._id}
            style={{
              marginBottom: 18,
              padding: 10,
              borderBottom: "1px solid #eee",
            }}
          >
            <strong>{user.name}</strong> <br />
            <span>Email: {user.email}</span> <br />
            <span>Phone: {user.phone || "N/A"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Applied;
