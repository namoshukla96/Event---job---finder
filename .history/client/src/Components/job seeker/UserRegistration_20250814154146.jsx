import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Context } from "../../Context";

const UserRegistration = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    about: "",
    pdf: null,
    avatar: null,
    skills: "",
    preview: null,
  });
  const { getUserToken } = useContext(Context);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "avatar" || name === "pdf") {
      const file = files?.[0] ?? null;
      setForm((prev) => ({
        ...prev,
        [name]: file,
        preview:
          name === "avatar" && file ? URL.createObjectURL(file) : prev.preview,
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formdata = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value) formdata.append(key, value);
    });

    try {
      const res = await axios.post(
        `http://localhost:2000/user/Registration`,
        formdata
      );
      getUserToken(res.data.token);
      navigate("/userLanding");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 animate-gradient-x">
      {/* Overlay for slight darkness */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Registration Card */}
      <div className="relative z-10 w-full max-w-md p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          User Registration
        </h2>

        {form.preview && (
          <div className="flex justify-center mb-4">
            <img
              src={form.preview}
              alt="Avatar Preview"
              className="w-20 h-20 rounded-full object-cover border border-white/40 shadow-md"
            />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <textarea
            name="about"
            placeholder="About"
            value={form.about}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-[80px]"
          />

          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            value={form.skills}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="file"
            name="avatar"
            accept="image/*"
            onChange={handleChange}
            className="block w-full text-white"
          />

          <input
            type="file"
            name="pdf"
            accept="application/pdf"
            onChange={handleChange}
            className="block w-full text-white"
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserRegistration;
