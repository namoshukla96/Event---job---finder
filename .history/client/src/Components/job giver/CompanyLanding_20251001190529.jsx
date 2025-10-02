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
    </div>
  );

  return (
    <div className="font-sans min-h-screen bg-gradient-to-br from-blue-950 via-indigo-950 to-gray-900 pb-16">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-800 via-indigo-800 to-purple-800 text-white py-24 text-center overflow-hidden">
        {/* Animated background circles */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-700 opacity-10 rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-indigo-600 opacity-10 rounded-full animate-ping-slow"></div>
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan-500 opacity-5 rounded-full animate-bounce-slow"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-down">
            {company?.companyName || "Welcome to TalentHub"}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90 leading-relaxed animate-fade-in-up">
            {company?.about ||
              "Connecting exceptional talent with extraordinary opportunities"}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
            {company?.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-cyan-400 transition-all duration-300 transform hover:-translate-y-1 animate-bounce-slow"
              >
                Visit Website
              </a>
            )}

            <button className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-cyan-500 text-cyan-300 font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-cyan-500 hover:text-white transition-all duration-300 transform hover:-translate-y-1">
              View Open Positions
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-cyan-400 opacity-80"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { value: 24, label: "Open Positions" },
          { value: 156, label: "Employees" },
          { value: 12, label: "Countries" },
          { value: 8, label: "Years Established" },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="bg-blue-900 bg-opacity-50 p-6 rounded-xl text-center transform transition-all duration-500 hover:scale-105 hover:bg-blue-800"
          >
            <div className="text-3xl font-bold text-cyan-400 mb-2">
              {stat.value}
            </div>
            <div className="text-sm text-blue-200">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Company Details & Open Positions */}
      {loading ? (
        <SkeletonLoader />
      ) : company ? (
        <div className="max-w-6xl mx-auto mt-8 p-8 bg-blue-900 bg-opacity-50 rounded-2xl shadow-xl transform transition-all duration-500 animate-fade-in-up">
          <h2 className="text-2xl font-bold text-cyan-400 mb-6">
            Company Details
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p>
                <span className="font-semibold text-blue-300">Email: </span>
                <span className="text-white">{company.email}</span>
              </p>
              <p>
                <span className="font-semibold text-blue-300">Phone: </span>
                <span className="text-white">{company.phone}</span>
              </p>
              {company.website && (
                <p>
                  <span className="font-semibold text-blue-300">Website: </span>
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
              <p className="text-white">{company.about}</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-cyan-400 mb-4">
                Open Positions
              </h3>
              {company.jobs?.length > 0 ? (
                <div className="grid gap-4">
                  {company.jobs.map((job, idx) => (
                    <div
                      key={job._id}
                      className="p-5 bg-gradient-to-r from-blue-800 to-indigo-800 rounded-xl shadow-sm border border-blue-700 transition-all duration-300 hover:shadow-lg hover:border-cyan-500 transform hover:-translate-y-1"
                      style={{ animationDelay: `${idx * 0.1}s` }}
                    >
                      <h4 className="font-semibold text-lg text-white mb-2">
                        {job.jobName}
                      </h4>
                      <p className="text-blue-200 mb-2">{job.Location}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-cyan-900 bg-opacity-40 text-cyan-300 text-xs rounded-full">
                          Full-time
                        </span>
                        <span className="px-3 py-1 bg-purple-900 bg-opacity-40 text-purple-300 text-xs rounded-full">
                          Senior
                        </span>
                        <span className="px-3 py-1 bg-blue-900 bg-opacity-40 text-blue-300 text-xs rounded-full">
                          Remote
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-blue-300">
                  No open positions at the moment.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {/* Footer CTA */}
      <div className="max-w-6xl mx-auto mt-16 p-8 bg-gradient-to-r from-blue-800 to-indigo-800 rounded-2xl text-center text-white">
        <h3 className="text-2xl font-bold mb-4">Ready to join our team?</h3>
        <p className="mb-6">
          Explore our open positions and find where you fit in our growing
          company.
        </p>
        <button className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 rounded-lg font-semibold shadow-lg transition-colors">
          View All Open Positions
        </button>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translate3d(0, -20px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate3d(0, 20px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes bounceSlow {
          0%,
          20%,
          50%,
          80%,
          100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }
        @keyframes pulseSlow {
          0%,
          100% {
            opacity: 0.1;
          }
          50% {
            opacity: 0.2;
          }
        }
        @keyframes pingSlow {
          0% {
            transform: scale(1);
            opacity: 0.1;
          }
          75%,
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        .animate-fade-in-down {
          animation: fadeInDown 0.8s ease-out;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }
        .animate-bounce-slow {
          animation: bounceSlow 2s infinite;
        }
        .animate-pulse-slow {
          animation: pulseSlow 3s infinite;
        }
        .animate-ping-slow {
          animation: pingSlow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default CompanyLanding;
