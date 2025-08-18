import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import Navbar from "./Navbar";

const CompanyLanding = () => {
  const [company, setCompany] = useState({});
  const { Authentication } = useContext(Context);

  useEffect(() => {
    axios
      .get(`http://localhost:2000/company/getComp`, {
        headers: {
          Authorization: Authentication,
        },
      })
      .then((res) => setCompany(res.data))
      .catch(() => setCompany(null));
  }, []);

  return (
    <div className="font-sans w-screen bg-gradient-to-br from-[#f9fbfd] to-[#eef3f9] min-h-screen">
      <Navbar />
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white py-20 text-center shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {company ? company.companyName : "Welcome to Our Company"}
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
          {company
            ? company.about
            : "Discover opportunities, connect with talent, and grow your business with us."}
        </p>

        {company && company.website && (
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 px-8 py-3 bg-white text-blue-600 font-semibold rounded-full shadow-md hover:shadow-lg hover:bg-blue-50 transition"
          >
            Visit Website
          </a>
        )}
      </div>

      {/* Company Info Section */}
      <div className="max-w-5xl mx-auto mt-12 p-8 bg-white rounded-2xl shadow-xl">
        {company ? (
          <>
            <h2 className="text-2xl font-bold text-blue-600 mb-6">
              Company Details
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <p>
                  <strong className="text-gray-700">📧 Email:</strong>{" "}
                  {company.email}
                </p>
                <p>
                  <strong className="text-gray-700">📞 Phone:</strong>{" "}
                  {company.phone}
                </p>
                <p>
                  <strong className="text-gray-700">🌐 Website:</strong>{" "}
                  {company.website || "N/A"}
                </p>
              </div>
              <div>
                <p>
                  <strong className="text-gray-700">📖 About:</strong>{" "}
                  {company.about}
                </p>
              </div>
            </div>

            <hr className="my-8 border-gray-200" />

            <h3 className="text-xl font-semibold text-cyan-600 mb-4">
              🚀 Jobs Posted
            </h3>
            {company.jobs && company.jobs.length > 0 ? (
              <ul className="space-y-3">
                {company.jobs.map((job) => (
                  <li
                    key={job._id}
                    className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg shadow-sm hover:shadow-md transition"
                  >
                    <span className="font-medium text-gray-800">
                      {job.jobName}
                    </span>{" "}
                    <span className="text-gray-600">— {job.Location}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic">No jobs posted yet.</p>
            )}
          </>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <p className="animate-pulse">Loading company info...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyLanding;
