import React, { useEffect, useState } from "react";
import axios from "axios";

const CompanyLanding = () => {
  const [company, setCompany] = useState(null);

  useEffect(() => {
    axios
      .get("/company/profile")
      .then((res) => setCompany(res.data.company))
      .catch(() => setCompany(null));
  }, []);

  return (
    <div
      style={{
        fontFamily: "Segoe UI, sans-serif",
        background: "#f7f9fc",
        minHeight: "100vh",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          background: "linear-gradient(90deg, #4f8cff 0%, #38c6fa 100%)",
          color: "#fff",
          padding: "60px 0",
          textAlign: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        }}
      >
        <h1 style={{ fontSize: "2.8rem", marginBottom: 10 }}>
          {company ? company.companyName : "Welcome to Our Company"}
        </h1>
        <p style={{ fontSize: "1.2rem", maxWidth: 600, margin: "0 auto" }}>
          {company
            ? company.about
            : "Discover opportunities, connect with talent, and grow your business with us."}
        </p>
        {company && company.website && (
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: 20,
              padding: "10px 28px",
              background: "#fff",
              color: "#4f8cff",
              borderRadius: 25,
              fontWeight: 600,
              textDecoration: "none",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            Visit Website
          </a>
        )}
      </div>

      {/* Company Info Section */}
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
        {company ? (
          <>
            <h2 style={{ color: "#4f8cff", marginBottom: 20 }}>
              Company Details
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "30px" }}>
              <div>
                <p>
                  <strong>Email:</strong> {company.email}
                </p>
                <p>
                  <strong>Phone:</strong> {company.phone}
                </p>
                <p>
                  <strong>Website:</strong> {company.website || "N/A"}
                </p>
              </div>
              <div>
                <p>
                  <strong>About:</strong> {company.about}
                </p>
              </div>
            </div>
            <hr style={{ margin: "30px 0" }} />
            <h3 style={{ color: "#38c6fa" }}>Jobs Posted</h3>
            <ul style={{ paddingLeft: 20 }}>
              {company.jobs && company.jobs.length > 0 ? (
                company.jobs.map((job) => (
                  <li key={job._id} style={{ marginBottom: 8 }}>
                    <span style={{ fontWeight: 500 }}>{job.jobName}</span>{" "}
                    &mdash; {job.Location}
                  </li>
                ))
              ) : (
                <li>No jobs posted yet.</li>
              )}
            </ul>
          </>
        ) : (
          <p style={{ textAlign: "center", color: "#888" }}>
            Loading company info...
          </p>
        )}
      </div>
    </div>
  );
};

export default CompanyLanding;
