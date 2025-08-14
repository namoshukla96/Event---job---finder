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
    skills: "",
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
    <div className="flex w-screen items-center justify-center min-h-screen bg-gradient-to-br from-blue-300 via-indigo-300 to-purple-300 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg space-y-5"
      >
        {/* Avatar Upload */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-500 shadow-lg ring-4 ring-indigo-200">
              {form.preview ? (
                <img
                  src={form.preview}
                  alt="Avatar Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-200 text-sm">
                  No Image
                </div>
              )}
            </div>
            <label
              htmlFor="avatarInput"
              className="absolute bottom-2 right-2 bg-indigo-500 text-white p-2 rounded-full cursor-pointer hover:bg-indigo-600 transition duration-200 shadow-md"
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
          <h2 className="text-2xl font-bold mt-4 text-gray-800">
            User Registration
          </h2>
          <p className="text-gray-500 text-sm">Create your account</p>
        </div>

        {/* Inputs */}
        {[
          {
            label: "Name",
            name: "username",
            type: "text",
            placeholder: "John Doe",
          },
          {
            label: "Email",
            name: "email",
            type: "email",
            placeholder: "john@example.com",
          },
          {
            label: "Password",
            name: "password",
            type: "password",
            placeholder: "••••••••",
          },
          {
            label: "Phone",
            name: "phone",
            type: "text",
            placeholder: "+123 456 7890",
          },
        ].map((field) => (
          <div key={field.name}>
            <label className="block text-gray-700 font-medium mb-1">
              {field.label}
            </label>
            <input
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={form[field.name]}
              onChange={handleChange}
              className="border text-zinc-700 p-3 w-full rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition"
              required
            />
          </div>
        ))}

        {/* About */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">About</label>
          <textarea
            name="about"
            placeholder="Tell us about yourself"
            value={form.about}
            onChange={handleChange}
            className="border text-zinc-700 p-3 w-full rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition"
            required
          />
        </div>

        {/* Skills */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Skills</label>
          <textarea
            name="skills"
            placeholder="Your skills (comma separated)"
            value={form.skills}
            onChange={handleChange}
            className="border text-zinc-700 p-3 w-full rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition"
            required
          />
        </div>

        {/* PDF Upload */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Resume (PDF)
          </label>
          <div className="flex items-center gap-3">
            <label
              htmlFor="pdfInput"
              className="flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-indigo-600 transition shadow-md"
            >
              <FaPaperclip /> Attach PDF
            </label>
            {form.pdf && (
              <span className="text-sm text-gray-600">{form.pdf.name}</span>
            )}
          </div>
          <input
            type="file"
            id="pdfInput"
            name="pdf"
            accept="application/pdf"
            onChange={handleChange}
            className="hidden"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-indigo-500 text-white py-3 px-6 rounded-lg w-full hover:bg-indigo-600 transition duration-200 font-semibold shadow-lg"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default UserRegistration;
