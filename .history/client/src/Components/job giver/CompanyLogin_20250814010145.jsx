import React, { useState } from "react";
import axios from "axios";
import { Context } from "../../Context";

const CompanyLogin = () => {
  const { getCompToken } = useContext(Context);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:2000/company/Login`, form);
      setMessage(res.data.company);
      getCompToken(res.data.token);
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };
  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>Company Login</h2>
      <form onSubmit={handleSubmit}>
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
        <button type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default CompanyLogin;
