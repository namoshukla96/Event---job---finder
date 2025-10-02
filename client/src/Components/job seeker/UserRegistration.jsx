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
    <div className="flex w-screen items-center justify-center min-h-screen bg-[#e0e5ec] p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] rounded-2xl p-8 w-full max-w-lg space-y-5"
      >
        {/* Avatar Upload */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] border-none">
              {form.preview ? (
                <img
                  src={form.preview}
                  alt="Avatar Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                  No Image
                </div>
              )}
            </div>
            <label
              htmlFor="avatarInput"
              className="absolute bottom-2 right-2 bg-[#6c63ff] text-white p-2 rounded-full cursor-pointer hover:bg-[#5950d4] transition duration-200 shadow-md"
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
          <h2 className="text-2xl font-bold mt-4 text-[#6c63ff]">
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
            type: "number",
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
              required
              className="w-full p-3 rounded-xl bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] focus:outline-none focus:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] transition"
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
            required
            className="w-full p-3 rounded-xl bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] focus:outline-none focus:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] transition"
          />
        </div>

        {/* Skills */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Skills</label>
          <textarea
            name="skills"
            placeholder="React, MongoDB, etc.."
            value={form.skills}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-xl bg-[#e0e5ec] shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] focus:outline-none focus:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] transition"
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
              className="flex items-center gap-2 bg-[#6c63ff] text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-[#5950d4] transition shadow-md"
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
          className="w-full py-3 mt-2 rounded-xl bg-[#e0e5ec] text-[#6c63ff] font-semibold shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] hover:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] transition transform hover:scale-[1.02]"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default UserRegistration;
