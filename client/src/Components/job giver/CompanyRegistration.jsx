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
          <div
            className="w-16 h-16 flex items-center justify-center rounded-full
            bg-[#e0e5ec] text-[#6c63ff]
            shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]"
          >
            <FaBuilding className="text-3xl" />
          </div>
          <h2 className="text-3xl font-extrabold text-center mt-4 bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
            Company Registration
          </h2>
        </div>

        {/* Company Name */}
        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={form.companyName}
          onChange={handleChange}
          className="w-full mb-4 px-4 py-3 rounded-xl bg-[#e0e5ec] border-none text-[#333]
            shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] focus:outline-none focus:ring-2 focus:ring-[#6c63ff]"
          required
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 px-4 py-3 rounded-xl bg-[#e0e5ec] border-none text-[#333]
            shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] focus:outline-none focus:ring-2 focus:ring-[#6c63ff]"
          required
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-4 px-4 py-3 rounded-xl bg-[#e0e5ec] border-none text-[#333]
            shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] focus:outline-none focus:ring-2 focus:ring-[#6c63ff]"
          required
        />

        {/* Website */}
        <input
          type="text"
          name="website"
          placeholder="Website"
          value={form.website}
          onChange={handleChange}
          className="w-full mb-4 px-4 py-3 rounded-xl bg-[#e0e5ec] border-none text-[#333]
            shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] focus:outline-none focus:ring-2 focus:ring-[#6c63ff]"
        />

        {/* Phone */}
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full mb-4 px-4 py-3 rounded-xl bg-[#e0e5ec] border-none text-[#333]
            shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] focus:outline-none focus:ring-2 focus:ring-[#6c63ff]"
          required
        />

        {/* About */}
        <textarea
          name="about"
          placeholder="About"
          value={form.about}
          onChange={handleChange}
          className="w-full mb-6 px-4 py-3 rounded-xl bg-[#e0e5ec] border-none text-[#333] resize-none
            shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] focus:outline-none focus:ring-2 focus:ring-[#6c63ff]"
          rows="3"
          required
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 rounded-full bg-[#e0e5ec] text-[#00bfa6] font-semibold
            shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff]
            hover:text-[#6c63ff] hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition"
        >
          Register
        </button>

        {/* Message */}
        {message && (
          <p className="text-center text-sm mt-4 text-[#6c63ff]">{message}</p>
        )}
      </form>
    </div>
  );
};

export default CompanyRegistration;
