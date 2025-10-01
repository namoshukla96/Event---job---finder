import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { Context } from "../../Context";
import UserNavbar from "./UserNavbar";
function UpdateUserProfile() {
  const { id } = useParams();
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
      const res = await axios.put(
        `http://localhost:2000/user/updateProfile/${id}`,
        formdata
      );

      navigate(`/userLanding/${user._id}`);
    } catch (err) {
      console.log(err);
    }
  };

  setForm(user);
  return (
    <div className="min-h-screen  bg-gray-100 p-6">
      <UserNavbar />
      <div className="flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-2xl p-8 max-w-lg w-full">
          {/* Avatar */}
          <div className="flex flex-col items-center">
            <img
              src={user?.avatar?.url}
              alt={user.username}
              className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-md object-cover"
            />
            <input
              className="mt-4 text-2xl font-bold text-gray-800"
              value={form.username}
            />
            <input className="text-gray-500" value={form.email} />
            <input className="text-gray-500" value={form.phone} />
          </div>

          {/* About */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">About</h2>
            <textarea
              className="text-gray-600"
              value={form.about || "No description available."}
            />
          </div>

          {/* Skills */}
          {user.skills?.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-gray-700 mb-2">
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {form.skills.map((skill, index) => (
                  <input
                    key={index}
                    className="px-3 py-1 text-sm bg-blue-100 text-blue-600 font-medium rounded-full"
                    value={skill}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Resume/PDF */}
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
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}

export default UpdateUserProfile;
