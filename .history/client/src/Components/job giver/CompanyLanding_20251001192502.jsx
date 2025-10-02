import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import Navbar from "./Navbar";
import { useParams } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  Users,
  Globe,
  Mail,
  Phone,
  Info,
  Building,
} from "lucide-react";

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

  // Loading skeleton component
  const SkeletonLoader = () => (
    <div className="max-w-6xl mx-auto mt-12 p-8 rounded-3xl bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] animate-pulse">
      <div className="h-8 bg-gray-400 rounded w-1/3 mb-6"></div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="h-4 bg-gray-400 rounded w-3/4"></div>
          <div className="h-4 bg-gray-400 rounded w-2/3"></div>
          <div className="h-4 bg-gray-400 rounded w-4/5"></div>
        </div>
        <div>
          <div className="h-4 bg-gray-400 rounded w-full"></div>
          <div className="h-4 bg-gray-400 rounded w-full mt-2"></div>
          <div className="h-4 bg-gray-400 rounded w-3/4 mt-2"></div>
        </div>
      </div>
      <div className="h-px bg-gray-400 my-8"></div>
      <div className="h-6 bg-gray-400 rounded w-1/4 mb-4"></div>
      <div className="space-y-3">
        <div className="h-16 bg-gray-400 rounded"></div>
        <div className="h-16 bg-gray-400 rounded"></div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#e0e5ec] text-[#333]">
      <Navbar />

      {/* Hero Section */}
      <div className="relative py-20 text-center overflow-hidden">
        {/* <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#6c63ff] opacity-10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#00bfa6] opacity-10 rounded-full animate-ping"></div>
        </div> */}

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 bg-gradient-to-r from-[#6c63ff] to-[#00bfa6] text-transparent bg-clip-text">
            {company ? company.companyName : "Welcome to TalentHub"}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-gray-600 leading-relaxed">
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
                className="inline-flex items-center px-6 py-3 rounded-full bg-[#e0e5ec] text-[#6c63ff] font-semibold
                shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition duration-300"
              >
                <Globe className="w-5 h-5 mr-2" />
                Visit Website
              </a>
            )}

            <button
              className="inline-flex items-center px-6 py-3 rounded-full bg-[#e0e5ec] text-[#00bfa6] font-semibold
                shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition duration-300"
            >
              View Open Positions
              <Briefcase className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { number: "24", label: "Open Positions" },
          { number: "156", label: "Employees" },
          { number: "12", label: "Countries" },
          { number: "8", label: "Years Established" },
        ].map((stat, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-[#e0e5ec]
            shadow-[8px_8px_16px_#c3c7ce,-8px_-8px_16px_#ffffff]
            hover:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff] transition duration-300"
          >
            <div className="text-2xl font-bold text-[#6c63ff] mb-2">
              {stat.number}
            </div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Company Info Section */}
      {loading ? (
        <SkeletonLoader />
      ) : company ? (
        <div
          className="max-w-6xl mx-auto mt-8 p-8 rounded-3xl bg-[#e0e5ec]
          shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff]"
        >
          <h2 className="text-2xl font-bold text-[#6c63ff] mb-6 flex items-center">
            <Building className="w-6 h-6 mr-2" />
            Company Details
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div
                className="flex items-center p-4 rounded-xl bg-[#e0e5ec]
                shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition duration-300"
              >
                <div className="p-3 rounded-full bg-[#e0e5ec] shadow-inner mr-4">
                  <Mail className="w-5 h-5 text-[#6c63ff]" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-[#333]">{company.email}</p>
                </div>
              </div>

              <div
                className="flex items-center p-4 rounded-xl bg-[#e0e5ec]
                shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition duration-300"
              >
                <div className="p-3 rounded-full bg-[#e0e5ec] shadow-inner mr-4">
                  <Phone className="w-5 h-5 text-[#00bfa6]" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium text-[#333]">{company.phone}</p>
                </div>
              </div>

              {company.website && (
                <div
                  className="flex items-center p-4 rounded-xl bg-[#e0e5ec]
                  shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                  hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition duration-300"
                >
                  <div className="p-3 rounded-full bg-[#e0e5ec] shadow-inner mr-4">
                    <Globe className="w-5 h-5 text-[#6c63ff]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Website</p>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#6c63ff] hover:text-[#00bfa6] transition"
                    >
                      {company.website}
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div
              className="flex items-start p-4 rounded-xl bg-[#e0e5ec]
              shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
              hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition duration-300"
            >
              <div className="p-3 rounded-full bg-[#e0e5ec] shadow-inner mr-4">
                <Info className="w-5 h-5 text-[#00bfa6]" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">About</p>
                <p className="font-medium text-[#333]">{company.about}</p>
              </div>
            </div>
          </div>

          <div className="h-px bg-gray-400 my-8"></div>

          <h3 className="text-xl font-semibold text-[#00bfa6] mb-6 flex items-center">
            <Briefcase className="w-5 h-5 mr-2" />
            Open Positions
          </h3>

          {company?.jobs && company?.jobs.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {company?.jobs.map((job, index) => (
                <div
                  key={job?._id}
                  className="p-6 rounded-2xl bg-[#e0e5ec]
                  shadow-[8px_8px_16px_#c3c7ce,-8px_-8px_16px_#ffffff]
                  hover:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff] transition duration-300"
                >
                  <h4 className="font-semibold text-lg text-[#333] mb-3">
                    {job?.jobName}
                  </h4>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{job?.Location}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-medium
                      bg-[#e0e5ec] text-[#6c63ff]
                      shadow-[3px_3px_6px_#c3c7ce,-3px_-3px_6px_#ffffff]"
                    >
                      Full-time
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-medium
                      bg-[#e0e5ec] text-[#00bfa6]
                      shadow-[3px_3px_6px_#c3c7ce,-3px_-3px_6px_#ffffff]"
                    >
                      Senior
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-medium
                      bg-[#e0e5ec] text-[#ff6b6b]
                      shadow-[3px_3px_6px_#c3c7ce,-3px_-3px_6px_#ffffff]"
                    >
                      Remote
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-8 rounded-2xl bg-[#e0e5ec]
              shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]"
            >
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#e0e5ec]
                shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] flex items-center justify-center"
              >
                <Briefcase className="w-8 h-8 text-gray-500" />
              </div>
              <p className="text-gray-600">No open positions at the moment.</p>
              <p className="text-gray-500 text-sm mt-2">
                Check back later for new opportunities
              </p>
            </div>
          )}
        </div>
      ) : (
        <div
          className="max-w-5xl mx-auto mt-12 p-8 rounded-3xl bg-[#e0e5ec]
          shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] text-center"
        >
          <div
            className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#e0e5ec]
            shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] flex items-center justify-center"
          >
            <Info className="w-8 h-8 text-gray-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Company Not Found
          </h3>
          <p className="text-gray-600">
            We couldn't find the company information you're looking for.
          </p>
        </div>
      )}

      {/* Footer CTA */}
      <div
        className="max-w-6xl mx-auto mt-16 p-8 rounded-3xl bg-[#e0e5ec]
        shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] text-center"
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          Ready to join our team?
        </h3>
        <p className="text-gray-600 max-w-2xl mx-auto mb-6">
          Explore our open positions and find where you fit in our growing
          company.
        </p>
        <button
          className="px-8 py-3 rounded-full bg-[#e0e5ec] text-[#00bfa6] font-semibold
          shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
          hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition duration-300"
        >
          View All Open Positions
        </button>
      </div>
    </div>
  );
};

export default CompanyLanding;
