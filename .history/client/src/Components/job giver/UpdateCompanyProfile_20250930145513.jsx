import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import { Context } from "../../Context";
import { FaBuilding } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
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
      setMessage(err.response?.data?.company || "]Edit failed");
    }
  };
  return (
    <div className=" w-screen  min-h-screen bg-gradient-to-br from-blue-300 via-indigo-300 to-purple-300 p-4">
      <Navbar />
      <div className="flex  items-center justify-center"></div>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md space-y-4"
      >
        {/* Header with icon */}
        <div className="flex flex-col items-center mb-4">
          <div className="bg-purple-500 p-4 rounded-full shadow-md">
            <FaBuilding className="text-white text-3xl" />
          </div>
          <h2 className="text-2xl font-bold text-gray-700 mt-2">
            Edit Company Profile
          </h2>
        </div>

        {/* Company Name */}
        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={form.companyName}
          onChange={handleChange}
          className="border p-2 w-full rounded focus:ring-2 focus:ring-purple-400 outline-none"
          required
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border text-gray-700 p-2 w-full rounded focus:ring-2 focus:ring-purple-400 outline-none"
          required
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="border text-gray-700 p-2 w-full rounded focus:ring-2 focus:ring-purple-400 outline-none"
          required
        />

        {/* Website */}
        <input
          type="text"
          name="website"
          placeholder="Website"
          value={form.website}
          onChange={handleChange}
          className="border text-gray-700 p-2 w-full rounded focus:ring-2 focus:ring-purple-400 outline-none"
        />

        {/* Phone */}
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="border text-gray-700 p-2 w-full rounded focus:ring-2 focus:ring-purple-400 outline-none"
          required
        />

        {/* About */}
        <textarea
          name="about"
          placeholder="About"
          value={form.about}
          onChange={handleChange}
          className="border text-gray-700 p-2 w-full rounded focus:ring-2 focus:ring-purple-400 outline-none"
          required
        />

        {/* Submit */}
        <button
          type="submit"
          className="bg-purple-500 text-white py-2 px-4 rounded w-full hover:bg-purple-600 transition duration-200"
        >
          Edit
        </button>

        {/* Message */}
        {message && (
          <p className="text-center text-sm mt-2 text-gray-600">{message}</p>
        )}
      </form>
    </div>
  );
}

export default UpdateCompanyProfile;
