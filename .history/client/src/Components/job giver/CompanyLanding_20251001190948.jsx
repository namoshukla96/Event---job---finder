"use client";
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { RiChatVoiceAiFill } from "react-icons/ri";
import UserNavbar from "./UserNavbar";
import { Context } from "../../Context";

export default function CompanyLanding() {
  const { UserAuthentication, user } = useContext(Context);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:2000/company/getComp", {
        headers: { Authorization: UserAuthentication },
      })
      .then((res) => {
        setCompany(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const sendMembers = async (companyId) => {
    try {
      await axios.put(
        `http://localhost:2000/user/members/${companyId}`,
        { userId: user._id },
        { headers: { Authorization: UserAuthentication } }
      );
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#e0e5ec]">
        <div className="animate-pulse w-80 h-48 bg-[#e0e5ec] rounded-3xl shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]"></div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#e0e5ec]">
        <p className="text-gray-500 text-lg">Company details not available.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e0e5ec] text-[#333]">
      <UserNavbar />

      <div className="max-w-6xl mx-auto mt-6 p-6 rounded-3xl bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff]">
        {/* Company Header */}
        <h1 className="text-3xl font-bold text-center mb-4 bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
          {company.companyName}
        </h1>
        <p className="text-center text-gray-700 mb-6">{company.about}</p>

        {/* Company Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="p-6 rounded-2xl bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]">
            <p>
              <span className="font-semibold text-[#6c63ff]">Email: </span>
              {company.email}
            </p>
            <p>
              <span className="font-semibold text-[#6c63ff]">Phone: </span>
              {company.phone}
            </p>
            {company.website && (
              <p>
                <span className="font-semibold text-[#6c63ff]">Website: </span>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00bfa6] hover:underline"
                >
                  {company.website}
                </a>
              </p>
            )}
          </div>

          {/* Stats */}
          <div className="p-6 rounded-2xl bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]">
            <p>
              <span className="font-semibold text-[#6c63ff]">Employees: </span>
              {company.employees || 0}
            </p>
            <p>
              <span className="font-semibold text-[#6c63ff]">
                Open Positions:{" "}
              </span>
              {company.jobs?.length || 0}
            </p>
            <p>
              <span className="font-semibold text-[#6c63ff]">
                Established:{" "}
              </span>
              {company.established || "-"}
            </p>
          </div>
        </div>

        {/* Open Positions */}
        <h2 className="text-2xl font-bold text-[#6c63ff] mb-6 text-center">
          Open Positions
        </h2>
        {company.jobs?.length === 0 ? (
          <p className="text-gray-500 text-center">
            No jobs available right now.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {company.jobs.map((job, index) => (
              <div
                key={job._id || index}
                className="relative p-6 rounded-3xl bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] hover:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff] transition"
              >
                {/* Chat Button */}
                <Link
                  to={`/chat/${company._id}/Company`}
                  onClick={() => sendMembers(company._id)}
                  className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full
                  bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                  text-[#6c63ff] hover:text-[#00bfa6] transition"
                >
                  <RiChatVoiceAiFill className="text-xl" />
                </Link>

                <h3 className="text-xl font-bold mb-2 text-[#333]">
                  {job.jobName}
                </h3>
                <p className="text-gray-600 mb-2">{job.Location}</p>
                <p className="text-gray-700 mb-2">Salary: ₹{job.Salary}</p>
                <p className="text-gray-700 mb-2">Deadline: {job.deadline}</p>

                {job.Skills?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {job.Skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs font-medium select-none bg-[#e0e5ec] text-[#6c63ff] shadow-[5px_5px_10px_#c3c7ce,-5px_-5px_10px_#ffffff] hover:shadow-[inset_5px_5px_10px_#c3c7ce,inset_-5px_-5px_10px_#ffffff] transition"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Apply Button */}
                <div className="mt-6">
                  {user?.appliedJobs?.includes(job._id) ? (
                    <button
                      disabled
                      className="w-full px-4 py-2 rounded-full bg-gray-400 text-white font-medium cursor-not-allowed shadow-inner"
                    >
                      ✅ Applied
                    </button>
                  ) : (
                    <Link
                      to={`/aboutJob/${job._id}`}
                      className="w-full inline-block px-6 py-3 rounded-full
                      bg-[#e0e5ec] text-[#00bfa6] font-semibold text-center
                      shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
                      hover:text-[#6c63ff]
                      hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition"
                    >
                      Apply Now
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
