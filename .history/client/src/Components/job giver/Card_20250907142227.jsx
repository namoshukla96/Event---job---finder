import React from "react";
import axios from "axios";

function Card() {
  const [jobs, setJobs] = useState([]);
  const { Authentication, company } = useContext(Context);

  const getCompAllJobs = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/company/getCompAllJobs/${company._id}`,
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

  return (
    <div>
      {jobs.map((job, index) => (
        <motion.div
          key={job._id || index}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className="p-6 bg-blue-900 bg-opacity-50 rounded-2xl shadow-lg border border-blue-700 hover:border-cyan-500 transition-all duration-300"
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-semibold text-white">{job.jobName}</h3>
            <span className="px-3 py-1 bg-cyan-900 bg-opacity-40 text-cyan-300 text-xs rounded-full font-medium">
              {job.jobType}
            </span>
          </div>

          <div className="space-y-3 text-sm text-blue-200 mb-6">
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-2 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>{job.Location}</span>
            </div>

            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-2 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-cyan-300 font-medium">₹{job.Salary}</span>
            </div>

            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-2 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>
                Deadline: <span className="text-red-400">{job.deadline}</span>
              </span>
            </div>
          </div>

          <div className="flex justify-between space-x-3">
            <Link
              to={`/applied/${id}?job=${job._id}`}
              className="flex-1 text-center px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium rounded-lg transition-colors"
            >
              View Applications
            </Link>
            <button
              onClick={() => handleDeleteJob(job._id)}
              className="px-4 py-2 bg-red-800 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default Card;
