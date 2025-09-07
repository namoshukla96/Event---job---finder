import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import Navbar from "./Navbar";
import { useParams } from "react-router-dom";

const CompanyLanding = () => {
  const [company, setCompany] = useState({});
  const [loading, setLoading] = useState(true);

  const { Authentication, applyJob } = useContext(Context);

  useEffect(() => {
    axios
      .get(`http://localhost:2000/company/getComp`, {
        headers: {
          Authorization: Authentication,
        },
      })
      .then((res) => {
        setCompany(res.data);
        console.log(res.data);

        setLoading(false);
      })
      .catch(() => {
        setCompany(null);
        setLoading(false);
      });
  }, []);
  console.log(company);

  // Loading skeleton component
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

  return (
    <div className="font-sans max-w-screen pb-16 bg-gradient-to-br from-blue-950 via-indigo-950 to-gray-900 min-h-screen">
      <Navbar />

      {/* Hero Section with enhanced design */}
      <div className="relative bg-gradient-to-r from-blue-800 via-indigo-800 to-purple-800 text-white py-24 text-center overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-700 opacity-10 rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-indigo-600 opacity-10 rounded-full animate-ping-slow"></div>
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan-500 opacity-5 rounded-full animate-bounce-slow"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-down">
            {company ? company.companyName : "Welcome to TalentHub"}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90 leading-relaxed animate-fade-in-up">
            {company
              ? company.about
              : "Connecting exceptional talent with extraordinary opportunities"}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
            {company && company.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-cyan-400 transition-all duration-300 transform hover:-translate-y-1 animate-bounce-slow"
              >
                Visit Website
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 ml-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            )}

            <button className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-cyan-500 text-cyan-300 font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-cyan-500 hover:text-white transition-all duration-300 transform hover:-translate-y-1">
              View Open Positions
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 ml-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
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
        <div className="bg-blue-900 bg-opacity-50 p-6 rounded-xl text-center transform transition-all duration-500 hover:scale-105 hover:bg-blue-800">
          <div className="text-3xl font-bold text-cyan-400 mb-2">24</div>
          <div className="text-sm text-blue-200">Open Positions</div>
        </div>
        <div className="bg-blue-900 bg-opacity-50 p-6 rounded-xl text-center transform transition-all duration-500 hover:scale-105 hover:bg-blue-800">
          <div className="text-3xl font-bold text-cyan-400 mb-2">156</div>
          <div className="text-sm text-blue-200">Employees</div>
        </div>
        <div className="bg-blue-900 bg-opacity-50 p-6 rounded-xl text-center transform transition-all duration-500 hover:scale-105 hover:bg-blue-800">
          <div className="text-3xl font-bold text-cyan-400 mb-2">12</div>
          <div className="text-sm text-blue-200">Countries</div>
        </div>
        <div className="bg-blue-900 bg-opacity-50 p-6 rounded-xl text-center transform transition-all duration-500 hover:scale-105 hover:bg-blue-800">
          <div className="text-3xl font-bold text-cyan-400 mb-2">8</div>
          <div className="text-sm text-blue-200">Years Established</div>
        </div>
      </div>

      {/* Company Info Section */}
      {loading ? (
        <SkeletonLoader />
      ) : company ? (
        <div className="max-w-6xl mx-auto mt-8 p-8 bg-blue-900 bg-opacity-50 rounded-2xl shadow-xl transform transition-all duration-500 animate-fade-in-up">
          <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            Company Details
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-blue-800 bg-opacity-40 rounded-lg transition-all hover:bg-blue-700 hover:shadow-sm">
                <div className="bg-cyan-900 bg-opacity-40 p-3 rounded-full mr-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-cyan-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-blue-300">Email</p>
                  <p className="font-medium text-white">{company.email}</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-blue-800 bg-opacity-40 rounded-lg transition-all hover:bg-blue-700 hover:shadow-sm">
                <div className="bg-cyan-900 bg-opacity-40 p-3 rounded-full mr-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-cyan-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-blue-300">Phone</p>
                  <p className="font-medium text-white">{company.phone}</p>
                </div>
              </div>

              {company.website && (
                <div className="flex items-center p-4 bg-blue-800 bg-opacity-40 rounded-lg transition-all hover:bg-blue-700 hover:shadow-sm">
                  <div className="bg-cyan-900 bg-opacity-40 p-3 rounded-full mr-4">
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
                  </div>
                  <div>
                    <p className="text-sm text-blue-300">Website</p>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-cyan-400 hover:underline"
                    >
                      {company.website}
                    </a>
                  </div>
                </div>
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

          <hr className="my-8 border-blue-700" />

          <h3 className="text-xl font-semibold text-cyan-400 mb-6 flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
              <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
            </svg>
            Open Positions
          </h3>

          {company?.jobs && company?.jobs.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {company?.jobs.map((job, index) => (
                <div
                  key={job?._id}
                  className="p-5 bg-gradient-to-r from-blue-800 to-indigo-800 rounded-xl shadow-sm border border-blue-700 transition-all duration-300 hover:shadow-lg hover:border-cyan-500 transform hover:-translate-y-1"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h4 className="font-semibold text-lg text-white mb-2">
                    {job?.jobName}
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
                    <span>{job?.Location}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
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
                  <button
                    onClick={() => applyJob(job._id)}
                    className="w-full mt-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-medium rounded-lg transition-colors flex items-center justify-center"
                  >
                    Apply Now
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-1"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-blue-800 bg-opacity-40 rounded-xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto text-blue-400 mb-3"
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
              <p className="text-blue-300">No open positions at the moment.</p>
              <p className="text-blue-400 text-sm mt-2">
                Check back later for new opportunities
              </p>
            </div>
          )}
        </div>
      ) : (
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
      )}

      {/* Footer CTA */}
      <div className="max-w-6xl mx-auto mt-16  p-8 bg-gradient-to-r from-blue-800 to-indigo-800 rounded-2xl text-center">
        <h3 className="text-2xl font-bold text-white mb-4">
          Ready to join our team?
        </h3>
        <p className="text-blue-200 max-w-2xl mx-auto mb-6">
          Explore our open positions and find where you fit in our growing
          company.
        </p>
        <button className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-lg shadow-lg transition-colors">
          View All Open Positions
        </button>
      </div>

      {/* Add custom animations */}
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
