import React, { useState, useContext } from "react";
import axios from "axios";
import { Context } from "../../Context";
import { useNavigate } from "react-router-dom";

const CompanyLogin = () => {
  // ACTION: Get the new 'storeCompanyData' function from the context.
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
        navigate("/companyLanding");
      } else {
        // Handle cases where the server response is not what you expect
        setMessage("Login failed: Invalid response from server.");
      }
    } catch (err) {
      console.error(err);
      // Provide more specific error messages if possible from err.response.data
      setMessage(
        err.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    }
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-br from-blue-300 via-indigo-300 to-purple-300 px-4">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-md p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Company Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 text-zinc-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full text-zinc-700 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors duration-300"
          >
            Login
          </button>
        </form>

        {message && (
          <p
            className={`mt-4 text-center text-sm ${
              message.toLowerCase().includes("failed")
                ? "text-red-500"
                : "text-green-500"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default CompanyLogin;
