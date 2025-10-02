import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Context } from "../../Context";

const UserLogin = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const { getUserToken } = useContext(Context);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:2000/user/login`, form);
      getUserToken(res.data.token);
      navigate("/userLanding");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex w-screen items-center justify-center min-h-screen bg-[#e0e5ec] p-4">
      <div className="bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-[#6c63ff] mb-6">
          User Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700"
            >
              Email Address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-3 rounded-xl bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] border-none focus:outline-none focus:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] transition"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-3 rounded-xl bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] border-none focus:outline-none focus:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] transition"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-3 mt-2 rounded-xl bg-[#e0e5ec] text-[#6c63ff] font-semibold shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] hover:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] transition transform hover:scale-[1.02]"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-5">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/userRegistration")}
            className="text-[#6c63ff] font-medium cursor-pointer hover:underline"
          >
            Register here
          </span>
        </p>
      </div>
    </div>
  );
};

export default UserLogin;
