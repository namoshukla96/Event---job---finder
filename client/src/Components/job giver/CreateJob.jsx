import React, { useContext, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Context } from "../../Context";

const CreateJob = () => {
  const { Authentication } = useContext(Context);
  const [form, setForm] = useState({
    jobName: "",
    jobType: "",
    Skills: "",
    description: "",
    Salary: "",
    Location: "",
    deadline: "",
    numberOfOpening: "",
    requirements: "",
    // company: will be set from logged-in company, not from form
  });
  const [message, setMessage] = useState("");
  const { id } = useParams();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Convert Skills string to array
      const payload = {
        ...form,
        Skills: form.Skills.split(",").map((s) => s.trim()),
      };
      const res = await axios.post(
        `http://localhost:2000/job/careteJob/${id}`,
        payload,
        {
          headers: {
            Authorization: Authentication,
          },
        }
      );
      setMessage(res.data.message || "Job created successfully");
    } catch (err) {
      setMessage(err.response?.data?.message || "Job creation failed");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>Create Job</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="jobName"
          placeholder="Job Name"
          value={form.jobName}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="text"
          name="jobType"
          placeholder="Job Type"
          value={form.jobType}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="text"
          name="Skills"
          placeholder="Skills (comma separated)"
          value={form.Skills}
          onChange={handleChange}
          required
        />
        <br />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="number"
          name="Salary"
          placeholder="Salary"
          value={form.Salary}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="text"
          name="Location"
          placeholder="Location"
          value={form.Location}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="date"
          name="deadline"
          placeholder="Deadline"
          value={form.deadline}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="number"
          name="numberOfOpening"
          placeholder="Number of Openings"
          value={form.numberOfOpening}
          onChange={handleChange}
          required
        />
        <br />
        <textarea
          name="requirements"
          placeholder="Requirements"
          value={form.requirements}
          onChange={handleChange}
          required
        />
        <br />
        <button type="submit">Create Job</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default CreateJob;
