import React from "react";

function Card() {
  const [jobs, setJobs] = useState([]);
  const getCompAllJobs = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/company/getCompAllJobs/${id}`,
        {
          headers: { Authorization: Authentication },
        }
      );

      setJobs(res.data || []);

      console.log("jobs2", res.data);

      setLoading(false);
    } catch {
      setLoading(false);
    }
  };
  useEffect(() => {
    getCompAllJobs();
  }, []);
  return <div></div>;
}

export default Card;
