import React, { useContext, useState } from "react";
import axios from "axios";
import { Context } from "../../Context";
import { FaBuilding } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const CompanyRegistration = () => {
  const { getCompToken } = useContext(Context);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    companyName: "",
    email: "",
    password: "",
    website: "",
    phone: "",
    about: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `http://localhost:2000/company/Registration`,
        form
      );
      setMessage(res.data.company);
      navigate("/compLogin");
      getCompToken(res.data.token);
    } catch (err) {
      setMessage(err.response?.data?.company || "Registration failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#e0e5ec] text-[#333] p-4">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl p-8 w-full max-w-lg
          bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff]
          hover:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff] 
          transition"
      >
        {/* Header with icon */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 flex items-center justify-center rounded-full
            bg-[#e0e5ec] text-[#6c63ff]
            shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]">
            <FaBuilding className="text-3xl" />
          </div>
          <h2 className="text-3xl font-extrabold text-center mt-4 bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
            Company Registration
          </h2>
        </div>

        {/* Company Name *
