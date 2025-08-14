import React, { useContext, useState } from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom"
import { Context } from "../../Context";

const UserRegistration = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    about: "",
    pdf: "",
    avatar: "",
    skills: "",
    preview: null,
  });
  const {getUserToken} = useContext(Context)
  const navigate = useNavigate()
  const handleChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    let file = e.target.files[0];
    if (name == "avatar" || name == "pdf") {
      setForm({ ...form, [name]: file, preview: URL.createObjectURL() });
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
    formdata.append("avatar", form.avatar);
    formdata.append("pdf", form.pdf);

    try {
      const res = await axios.post(
        `http://localhost:2000/user/Registration`,
        formdata
      );
getUserToken(res.data.)
      navigate("/")
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>User Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="Name"
          placeholder="Name"
          value={form.Name}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <br />
        <textarea
          name="about"
          placeholder="About"
          value={form.about}
          onChange={handleChange}
          required
        />
        <br />
        <button type="submit">Register</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default UserRegistration;
