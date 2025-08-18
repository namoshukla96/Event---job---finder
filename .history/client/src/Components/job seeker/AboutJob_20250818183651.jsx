import React, { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function AboutJob() {
  const [job, setJob] = useState({});
  const { id } = useParams();
  const getJob = async () => {
    try {
      const res = await axios.get(`http://localhost:2000/job/getById/${id}`);
      setJob(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <h1>job.jobName</h1>
      <h1>job.jobType</h1>
      <h1>{job.Skills.map((skill) => skill)}</h1>
      <h1>job.description</h1>
      <h1>job.Salary</h1>
      <h1>job.Location</h1>
      <h1>job.deadline</h1>
      <h1>job.numberOfOpening</h1>
      <h1>job.requirements</h1>
      <h1>job.company</h1>
    </div>
  );
}

export default AboutJob;
