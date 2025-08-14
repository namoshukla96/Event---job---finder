import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Context } from "../../Context";
import { FaCamera, FaPaperclip } from "react-icons/fa";

const UserRegistration = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    about: "",
    pdf: null,
    avatar: null,
    skills: [],
    preview: null,
  });

  const { getUserToken } = useContext(Context);
  const navigate = useNavigate();

  const handleChange = (e) => {
    let { name, value, files } = e.target;
    if (name === "avatar" && files[0]) {
      setForm({
        ...form,
        avatar: files[0],
        preview: URL.createObjectURL(files[0]),
      });
      return;
    }
    if (name === "pdf" && files[0]) {
      setForm({ ...form, pdf: files[0] });
      return;
    }
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formdata = new FormData();
    formdata.append("username", form.username);
    formdata.append("email", form.email);
    formdata.append("password", form.password);
    formdata.append("phone", form.phone);
    formdata.append("about", form.about);
    formdata.append("skills", form.skills);
    if (form.avatar) formdata.append("avatar", form.avatar);
    if (form.pdf) formdata.append("pdf", form.pdf);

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
    <div className="flex w-screen items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md space-y-4"
      >
        {/* Avatar Upload */}
        <div className="relative flex justify-center mb-6">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-blue-400 shadow-md">
            {form.preview ? (
              <img
                src={form.preview}
                alt="Avatar Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-200">
                No Image
              </div>
            )}
          </div>
          <label
            htmlFor="avatarInput"
            className="absolute bottom-0 right-[35%] bg-blue-500 text-white p-2 rounded-full cursor-pointer hover:bg-blue-600 shadow-md"
          >
            <FaCamera />
          </label>
          <input
            type="file"
            id="avatarInput"
            name="avatar"
            accept="image/*"
            onChange={handleChange}
            className="hidden"
          />
        </div>

        {/* Username */}
        <input
          type="text"
          name="username"
          placeholder="Name"
          value={form.username}
          onChange={handleChange}
          className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border text-zinc-700 p-2 w-full rounded focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="border text-black p-2 w-full rounded focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />

        {/* Phone */}
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="border text-zinc-700 p-2 w-full rounded focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />

        {/* About */}
        <textarea
          name="about"
          placeholder="About"
          value={form.about}
          onChange={handleChange}
          className="border text-zinc-700 p-2 w-full rounded focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />

        {/* Skills*/}
        <textarea
          name="skills"
          placeholder="skills"
          value={form.skills}
          onChange={handleChange}
          className="border text-zinc-700 p-2 w-full rounded focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />
        {/* PDF Upload */}
        <div className="flex items-center gap-2">
          <label
            htmlFor="pdfInput"
            className="flex items-center gap-2 cursor-pointer text-blue-600 hover:underline"
          >
            <FaPaperclip /> Attach PDF
          </label>
          <input
            type="file"
            id="pdfInput"
            name="pdf"
            accept="application/pdf"
            onChange={handleChange}
            className="hidden"
          />
        </div>
        {form.pdf && (
          <p className="text-sm text-gray-500">Selected: {form.pdf.name}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded w-full hover:bg-blue-600 transition duration-200"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default UserRegistration;
