import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import Navbar from "./Navbar";

const CompanyLanding = () => {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  const { Authentication } = useContext(Context);

  useEffect(() => {
    axios
      .get(`http://localhost:2000/company/getComp`, {
        headers: { Authorization: Authentication },
      })
      .then((res) => setCompany(res.data))
      .catch(() => setCompany(null))
      .finally(() => setLoading(false));
  }, [Authentication]);

  // Skeleton Loader
  const SkeletonLoader = () => (
    <div className="max-w-6xl mx-auto mt-12 p-8 bg-blue-900 rounded-2xl shadow-xl animate-pulse">
      <div className="h-8 bg-blue-800 rounded w-1/3 mb-6"></div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="h-4 bg-blue-800 rounded w-3/4"></div>
          <div className="h-4 bg-blue-800 rounded w-2/3"></div>
          <div className="h-4 bg-blue-800 rounded w-4/5"></div>
        </div>
        <div>
          <div className="h-4 bg-blue-800 rounded w-full"></div>
          <div className="h-4 bg-blue-800 rounded w-full mt-2"></div>
          <div className="h-4 bg-blue-800 rounded w-3/4 mt-2"></div>
        </div>
      </div>
      <div className="h-px bg-blue-800 my-8"></div>
      <div className="h-6 bg-blue-800 rounded w-1/4 mb-4"></div>
      <div className="space-y-3">
        <div className="h-16 bg-blue-800 rounded"></div>
        <div className="h-16 bg-blue-800 rounded"></div>
      </div>
    </div>
  );

  // No company found
  const NoCompany = () => (
    <div className="max-w-5xl mx-auto mt-12 p-8 bg-blue-900 bg-opacity-50 rounded-2xl shadow-xl text-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-16 w-16 mx-auto text-blue-400 mb-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <h3 className="text-xl font-semibold text-white mb-2">
        Company Not Found
      </h3>
      <p className="text-blue-300">
        We couldn't find the company information you're looking for.
      </p>
    </div>
  );

  if (loading) return <SkeletonLoader />;
  if (!company) return <NoCompany />;

  return (
    <div className="font-sans max-w-screen pb-16 bg-gradient-to-br from-blue-950 via-indigo-950 to-gray-900 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-800 via-indigo-800 to-purple-800 text-white py-24 text-center overflow-hidden">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          {company.companyName}
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90 leading-relaxed">
          {company.about}
        </p>
        {company.website && (
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-cyan-400 transition-all duration-300"
          >
            Visit Website
          </a>
        )}
      </div>

      {/* Stats Section */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
        <StatCard number={company.openPositions || 0} label="Open Positions" />
        <StatCard number={company.employees || 0} label="Employees" />
        <StatCard number={company.countries || 0} label="Countries" />
        <StatCard number={company.years || 0} label="Years Established" />
      </div>

      {/* Company Info Section */}
      <div className="max-w-6xl mx-auto mt-8 p-8 bg-blue-900 bg-opacity-50 rounded-2xl shadow-xl">
        <CompanyDetails company={company} />
        <OpenPositions jobs={company.jobs || []} />
      </div>
    </div>
  );
};

// Reusable components
const StatCard = ({ number, label }) => (
  <div className="bg-blue-900 bg-opacity-50 p-6 rounded-xl text-center transform transition-all duration-500 hover:scale-105 hover:bg-blue-800">
    <div className="text-3xl font-bold text-cyan-400 mb-2">{number}</div>
    <div className="text-sm text-blue-200">{label}</div>
  </div>
);

const CompanyDetails = ({ company }) => (
  <div className="grid md:grid-cols-2 gap-8 mb-8">
    <div className="space-y-4">
      <InfoCard label="Email" value={company.email} icon="email" />
      <InfoCard label="Phone" value={company.phone} icon="phone" />
      {company.website && (
        <InfoCard label="Website" value={company.website} icon="link" />
      )}
    </div>
    <div className="flex items-start p-4 bg-blue-800 bg-opacity-40 rounded-lg transition-all hover:bg-blue-700 hover:shadow-sm">
      <div className="bg-cyan-900 bg-opacity-40 p-3 rounded-full mr-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-cyan-400"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <div>
        <p className="text-sm text-blue-300 mb-1">About</p>
        <p className="font-medium text-white">{company.about}</p>
      </div>
    </div>
  </div>
);

const InfoCard = ({ label, value, icon }) => (
  <div className="flex items-center p-4 bg-blue-800 bg-opacity-40 rounded-lg transition-all hover:bg-blue-700 hover:shadow-sm">
    <div className="bg-cyan-900 bg-opacity-40 p-3 rounded-full mr-4">
      {icon === "email" && <EmailIcon />}
      {icon === "phone" && <PhoneIcon />}
      {icon === "link" && <LinkIcon />}
    </div>
    <div>
      <p className="text-sm text-blue-300">{label}</p>
      {icon === "link" ? (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-cyan-400 hover:underline"
        >
          {value}
        </a>
      ) : (
        <p className="font-medium text-white">{value}</p>
      )}
    </div>
  </div>
);

const OpenPositions = ({ jobs }) => (
  <>
    <h3 className="text-xl font-semibold text-cyan-400 mb-6">Open Positions</h3>
    {jobs.length > 0 ? (
      <div className="grid md:grid-cols-2 gap-4">
        {jobs.map((job) => (
          <div
            key={job._id}
            className="p-5 bg-gradient-to-r from-blue-800 to-indigo-800 rounded-xl shadow-sm border border-blue-700 transition-all duration-300 hover:shadow-lg hover:border-cyan-500 transform hover:-translate-y-1"
          >
            <h4 className="font-semibold text-lg text-white mb-2">
              {job.jobName}
            </h4>
            <div className="flex items-center text-white mb-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>{job.Location}</span>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="text-center py-8 bg-blue-800 bg-opacity-40 rounded-xl">
        <p className="text-blue-300">No open positions at the moment.</p>
      </div>
    )}
  </>
);

// Icon components
const EmailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 text-cyan-400"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
  </svg>
);

const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 text-cyan-400"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
);

const LinkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 text-cyan-400"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z"
      clipRule="evenodd"
    />
  </svg>
);

export default CompanyLanding;
