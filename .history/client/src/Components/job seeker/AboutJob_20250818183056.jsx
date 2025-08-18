import React from "react";

function AboutJob() {
  const getJob = async () => {
    try {
      const res = await axios.get(`http://localhost:2000/job/getById/${id}`);
      setJob(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  return <div></div>;
}

export default AboutJob;
