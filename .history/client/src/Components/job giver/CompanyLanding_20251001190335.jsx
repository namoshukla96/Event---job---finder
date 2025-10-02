import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import Navbar from "./Navbar";

const CompanyLanding = () => {
  const [company, setCompany] = useState({});
  const [loading, setLoading] = useState(true);

  const { Authentication } = useContext(Context);

  useEffect(() => {
    axios
      .get(`http://localhost:2000/company/getComp`, {
        headers: { Authorization: Authentication },
      })
      .then((res) => {
        setCompany(res.data);
        setLoading(false);
      })
      .catch(() => {
        setCompany(null);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-900 to-blue-950">
        <div className="text-white text-xl animate-pulse">
          Loading Company...
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-900 to-blue-950 text-white">
        <h1 className="text-3xl font-bold mb-4">Company Not Found</h1>
        <p className="text-lg">Check back later for company information.</p>
      </div>
    );
  }

  return (
    <div className="font-sans bg-gradient-to-br from-indigo-950 via-blue-950 to-gray-900 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-indigo-900 text-white py-28 px-6 text-center overflow-hidden">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          {company.companyName}
        </h1>
        <p className="text-lg md:text-2xl max-w-2xl mx-auto mb-8 opacity-90">
          {company.about ||
            "Connecting exceptional talent with extraordinary opportunities"}
        </p>
        <div className="flex justify-center gap-4">
          {company.website && (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-cyan-500 rounded-lg text-white font-semibold shadow-lg hover:bg-cyan-400 transform hover:-translate-y-1 transition-all"
            >
              Visit Website
            </a>
          )}
          <button className="px-6 py-3 border-2 border-cyan-500 text-cyan-300 font-semibold rounded-lg hover:bg-cyan-500 hover:text-white transform hover:-translate-y-1 transition-all">
            View Open Positions
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-6xl mx-auto py-12 grid grid-cols-2 md:grid-cols-4 gap-6 px-6">
        {[
          { value: 24, label: "Open Positions" },
          { value: 156, label: "Employees" },
          { value: 12, label: "Countries" },
          { value: 8, label: "Years Established" },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="bg-white/10 backdrop-blur-md p-6 rounded-2xl text-center hover:scale-105 transform transition-all duration-300"
          >
            <div className="text-3xl font-bold text-cyan-400 mb-2">
              {stat.value}
            </div>
            <div className="text-sm text-gray-200">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Company Details */}
      <div className="max-w-6xl mx-auto py-12 px-6 grid md:grid-cols-2 gap-8">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 space-y-4 hover:shadow-lg transition-all">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">
            Company Info
          </h2>
          <p>
            <span className="font-semibold text-gray-300">Email: </span>
            <span className="text-white">{company.email}</span>
          </p>
          <p>
            <span className="font-semibold text-gray-300">Phone: </span>
            <span className="text-white">{company.phone}</span>
          </p>
          {company.website && (
            <p>
              <span className="font-semibold text-gray-300">Website: </span>
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline"
              >
                {company.website}
              </a>
            </p>
          )}
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 hover:shadow-lg transition-all">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">About</h2>
          <p className="text-white">{company.about}</p>
        </div>
      </div>

      {/* Open Positions */}
      <div className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-cyan-400 mb-8">
          Open Positions
        </h2>
        {company.jobs && company.jobs.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {company.jobs.map((job) => (
              <div
                key={job._id}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 hover:scale-105 transform transition-all shadow-md"
              >
                <h3 className="text-xl font-semibold text-white mb-2">
                  {job.jobName}
                </h3>
                <p className="text-gray-200 mb-2">{job.Location}</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs bg-cyan-500/30 text-cyan-400 px-2 py-1 rounded-full">
                    Full-time
                  </span>
                  <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-1 rounded-full">
                    Senior
                  </span>
                  <span className="text-xs bg-blue-500/30 text-blue-300 px-2 py-1 rounded-full">
                    Remote
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-300">
            <p>No open positions at the moment.</p>
            <p className="mt-2 text-gray-400">
              Check back later for new opportunities.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyLanding;
