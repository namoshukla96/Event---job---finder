import React, { useState, useContext } from "react";
import axios from "axios";
import { Context } from "../../Context";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBuilding, FaEnvelope, FaLock } from "react-icons/fa";

const CompanyLogin = () => {
  const { getCompToken, storeCompanyData } = useContext(Context);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:2000/company/Login`, form);

      // Check if the server response includes the token AND the company object
      if (res.data.token && res.data.company) {
        // Step 1: Save the token (as before)
        getCompToken(res.data.token);

        // Step 2 (THE FIX): Save the full company object to the global state.
        storeCompanyData(res.data.company);

        // Step 3: Navigate to the landing page
        navigate("/compLanding");
      } else {
        setMessage("Invalid response from server. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.msg ||
          "Login failed. Please check your credentials."
      );
    }
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-[#e0e5ec] px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative rounded-3xl p-8 w-full max-w-md
          bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] 
          hover:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff] 
          transition"
      >
        {/* Header with Icon */}
        <motion.div
          className="flex flex-col items-center mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div
            className="p-4 rounded-full
            bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
            text-[#6c63ff] mb-4"
          >
            <FaBuilding className="text-2xl" />
          </div>
          <h2 className="text-2xl font-extrabold text-center bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
            Company Login
          </h2>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Email Address
            </label>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6c63ff]" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl 
                  bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                  text-[#333] placeholder-gray-500 border-none focus:outline-none
                  focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-[#6c63ff]">
              Password
            </label>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6c63ff]" />
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl 
                  bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff]
                  text-[#333] placeholder-gray-500 border-none focus:outline-none
                  focus:shadow-[inset_8px_8px_16px_#c3c7ce,inset_-8px_-8px_16px_#ffffff]"
              />
            </div>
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
            Login
          </motion.button>
        </form>

        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-6 text-center text-sm font-medium ${
              message.toLowerCase().includes("failed")
                ? "text-red-500"
                : "text-green-500"
            }`}
          >
            {message}
          </motion.p>
        )}

        {/* Additional Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-center"
        >
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <a
              href="/companyRegister"
              className="text-[#6c63ff] hover:text-[#00bfa6] font-medium transition-colors"
            >
              Sign up here
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CompanyLogin;
