import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Context } from "../../Context";
import UserNavbar from "./UserNavbar";
import axios from "axios";
import { FaPaperclip } from "react-icons/fa";

function UpdateUserProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(Context);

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

  // ✅ Populate form with user data once
  useEffect(() => {
    if (user) {
      setForm({
        username: user.username || "",
        email: user.email || "",
        password: "",
        phone: user.phone || "",
        about: user.about || "",
        pdf: null,
        avatar: null,
        skills: user.skills || [],
        preview: user.avatar?.url || null,
      });
    }
  }, [user]);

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
    formdata.append("skills", JSON.stringify(form.skills));
    if (form.avatar) formdata.append("avatar", form.avatar);
    if (form.pdf) formdata.append("pdf", form.pdf);

    try {
      await axios.put(
        `http://localhost:2000/user/updateProfile/${id}`,
        formdata
      );
      navigate(`/userLanding/${user._id}`);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 ">
      <UserNavbar />
      <div className="flex items-center justify-center mt-4">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-8 max-w-lg w-full"
        >
          {/* Avatar */}
          <div className="flex flex-col items-center">
            <img
              src={form.preview || "https://via.placeholder.com/150"}
              alt={form.username}
              className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-md object-cover"
            />
            <input
              type="file"
              name="avatar"
              accept="image/*"
              onChange={handleChange}
              className="mt-2"
            />
          </div>

          {/* Basic Info */}
          <input
            name="username"
            className="mt-4 w-full border p-2 rounded"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
          />
          <input
            name="email"
            className="mt-2 w-full border p-2 rounded"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />
          <input
            name="phone"
            className="mt-2 w-full border p-2 rounded"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
          />

          {/* About */}
          <div className="mt-4">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">About</h2>
            <textarea
              name="about"
              className="w-full border p-2 rounded"
              value={form.about}
              onChange={handleChange}
              placeholder="Write something about yourself..."
            />
          </div>

          {/* Skills */}
          {form.skills.length > 0 && (
            <div className="mt-4">
              <h2 className="text-lg font-semibold text-gray-700 mb-2">
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {form.skills.map((skill, index) => (
                  <input
                    key={index}
                    className="px-3 py-1 text-sm bg-blue-100 text-blue-600 font-medium rounded-full"
                    value={skill}
                    onChange={(e) => {
                      const newSkills = [...form.skills];
                      newSkills[index] = e.target.value;
                      setForm({ ...form, skills: newSkills });
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Resume/PDF */}
          <div className="mt-4">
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
            className="mt-6 bg-indigo-500 text-white py-3 px-6 rounded-lg w-full hover:bg-indigo-600 transition duration-200 font-semibold shadow-lg"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateUserProfile;
