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
    <div className="min-h-screen bg-[#e0e5ec]">
      <UserNavbar />
      <div className="flex items-center justify-center mt-6 px-4">
        <form
          onSubmit={handleSubmit}
          className="bg-[#e0e5ec] shadow-[10px_10px_20px_#c3c7ce,-10px_-10px_20px_#ffffff] rounded-3xl p-8 max-w-lg w-full"
        >
          {/* Avatar */}
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 rounded-full p-1 bg-[#e0e5ec] shadow-[8px_8px_16px_#c3c7ce,-8px_-8px_16px_#ffffff]">
              <img
                src={form.preview || "https://via.placeholder.com/150"}
                alt={form.username}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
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
            className="mt-4 w-full p-2 rounded-xl bg-[#e0e5ec] shadow-[inset_5px_5px_10px_#c3c7ce,inset_-5px_-5px_10px_#ffffff] focus:outline-none"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
          />
          <input
            name="email"
            className="mt-2 w-full p-2 rounded-xl bg-[#e0e5ec] shadow-[inset_5px_5px_10px_#c3c7ce,inset_-5px_-5px_10px_#ffffff] focus:outline-none"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />
          <input
            name="phone"
            className="mt-2 w-full p-2 rounded-xl bg-[#e0e5ec] shadow-[inset_5px_5px_10px_#c3c7ce,inset_-5px_-5px_10px_#ffffff] focus:outline-none"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
          />

          {/* About */}
          <textarea
            name="about"
            className="mt-4 w-full p-2 rounded-xl bg-[#e0e5ec] shadow-[inset_5px_5px_10px_#c3c7ce,inset_-5px_-5px_10px_#ffffff] focus:outline-none"
            value={form.about}
            onChange={handleChange}
            placeholder="Write something about yourself..."
          />

          {/* Skills */}
          {form.skills.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {form.skills.map((skill, index) => (
                <input
                  key={index}
                  className="px-3 py-1 text-sm bg-[#e0e5ec] text-[#6c63ff] font-medium rounded-full shadow-[5px_5px_10px_#c3c7ce,-5px_-5px_10px_#ffffff] focus:outline-none"
                  value={skill}
                  onChange={(e) => {
                    const newSkills = [...form.skills];
                    newSkills[index] = e.target.value;
                    setForm({ ...form, skills: newSkills });
                  }}
                />
              ))}
            </div>
          )}

          {/* Resume/PDF */}
          <div className="mt-4">
            <label className="block text-[#00bfa6] font-semibold mb-1">
              Resume (PDF)
            </label>
            <div className="flex items-center gap-3">
              <label
                htmlFor="pdfInput"
                className="flex items-center gap-2 bg-[#e0e5ec] text-[#00bfa6] px-4 py-2 rounded-xl cursor-pointer shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition"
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
            className="mt-6 w-full py-3 rounded-2xl bg-[#e0e5ec] text-[#00bfa6] font-semibold shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] hover:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] transition"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateUserProfile;
