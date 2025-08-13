import React, { useEffect, useState } from "react";
import axios from "axios";

const CompanyProfile = () => {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Replace with your actual API endpoint and authentication logic
    axios
      .get("/company/profile")
      .then((res) => {
        setCompany(res.data.company);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!company) return <p>No company data found.</p>;

  return (
    <div
      style={{
        maxWidth: 500,
        margin: "auto",
        border: "1px solid #ccc",
        padding: 20,
      }}
    >
      <h2>Company Profile</h2>
      <p>
        <strong>Name:</strong> {company.companyName}
      </p>
      <p>
        <strong>Email:</strong> {company.email}
      </p>
      <p>
        <strong>Website:</strong> {company.website || "N/A"}
      </p>
      <p>
        <strong>Phone:</strong> {company.phone}
      </p>
      <p>
        <strong>About:</strong> {company.about}
      </p>
      <h3>Jobs Posted</h3>
      <ul>
        {company.jobs && company.jobs.length > 0 ? (
          company.jobs.map((job) => <li key={job._id}>{job.jobName}</li>)
        ) : (
          <li>No jobs posted yet.</li>
        )}
      </ul>
    </div>
  );
};

export default CompanyProfile;
