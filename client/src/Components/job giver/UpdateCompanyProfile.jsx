import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import { Context } from "../../Context";
import { FaBuilding, FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import { motion } from "framer-motion";

function UpdateCompanyProfile() {
  const { company, Authentication } = useContext(Context);
  const { id } = useParams();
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

  useEffect(() => {
    if (company) {
      setForm({
        companyName: company.companyName || "",
        email: company.email || "",
        password: "", // keep blank for security
        website: company.website || "",
        phone: company.phone || "",
        about: company.about || "",
      });
    }
  }, [company]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:2000/company/updateProfile/${id}`,
        form,
        {
          headers: { Authorization: Authentication },
        }
      );
      setMessage(res.data.company);
      navigate(`/compProfile/${id}`);
    } catch (err) {
      setMessage(err.response?.data?.company || "Edit failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#e0e5ec] text-[#333]">
      <Navbar />

      <div className="flex items-center justify-center p-6">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative rounded-3xl p-8 w-full max-w-md
            bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] 
            hover:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff] 
            transition"
        >
          {/* Header with icon */}
          <motion.div
            className="flex flex-col items-center mb-6"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div
              className="p-4 rounded-full
              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
              text-[#6c63ff] mb-4"
            >
              <FaEdit className="text-2xl" />
            </div>
            <h2 className="text-2xl font-extrabold text-center bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
              Edit Company Profile
            </h2>
          </motion.div>

          {/* Company Name */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Company Name
            </label>
            <input
              type="text"
              name="companyName"
              placeholder="Company Name"
              value={form.companyName}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              required
            />
          </div>

          {/* Website */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Website
            </label>
            <input
              type="text"
              name="website"
              placeholder="Website"
              value={form.website}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
            />
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Phone
            </label>
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              required
            />
          </div>

          {/* About */}
          <div className="mb-6">
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              About
            </label>
            <textarea
              name="about"
              placeholder="About"
              value={form.about}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl 
                bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                text-[#333] placeholder-gray-500 border-none focus:outline-none
                focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              rows="4"
              required
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 rounded-xl text-lg font-semibold transition-all
              bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
              hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
              text-[#6c63ff] hover:text-[#00bfa6]"
          >
            Update Profile
          </motion.button>

          {/* Message */}
          {message && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-sm mt-4 text-gray-600"
            >
              {message}
            </motion.p>
          )}
        </motion.form>
      </div>
    </div>
  );
}

export default UpdateCompanyProfile;
