"use client";

// It's a good practice to import React and necessary hooks.
// useMemo is added for performance optimization.
import React, { useContext, useState, useMemo } from "react";
import axios from "axios";

// To make this a single-file component, we will simulate react-router-dom's navigation.
// In a real app, you would use the library. Here, we'll log to the console.
const useNavigate = () => {
  return (path) => {
    console.log(`Navigating to: ${path}`);
    // In a real app, this would change the URL.
    // For this self-contained example, we can show an alert or a message.
    alert(`This would navigate to ${path}`);
  };
};

// --- MOCK DATA AND COMPONENTS ---
// To resolve the import errors, we'll create mock data and components
// that would normally be imported from other files.

// Mock Context to provide necessary data without external files.
const mockJobs = [
  {
    _id: "1",
    jobName: "Senior Event Manager",
    company: { _id: "c1", companyName: "Innovate Events Co." },
    Salary: "80000",
    Location: "New York, NY",
    numberOfOpening: 2,
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    Skills: [
      "Project Management",
      "Client Relations",
      "Budgeting",
      "Marketing",
    ],
  },
  {
    _id: "2",
    jobName: "Creative Director",
    company: { _id: "c2", companyName: "Spectacle Makers" },
    Salary: "95000",
    Location: "Los Angeles, CA",
    numberOfOpening: 1,
    deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    Skills: ["Creative Strategy", "Team Leadership", "Brand Development"],
  },
  {
    _id: "3",
    jobName: "Logistics Coordinator",
    company: { _id: "c1", companyName: "Innovate Events Co." },
    Salary: "55000",
    Location: "Chicago, IL",
    numberOfOpening: 3,
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    Skills: ["Vendor Management", "Scheduling", "Problem Solving", "Logistics"],
  },
  {
    _id: "4",
    jobName: "Event Marketing Specialist",
    company: { _id: "c3", companyName: "Gatherings Inc." },
    Salary: "65000",
    Location: "Remote",
    numberOfOpening: 1,
    deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    Skills: ["Social Media", "Email Marketing", "Content Creation"],
  },
];

const mockUser = {
  _id: "user123",
  name: "Jane Doe",
  appliedJobs: ["3"], // User has applied to job with _id '3'
};

const Context = React.createContext();

// Mock UserNavbar component
const UserNavbar = () => (
  <nav className="bg-gray-800 p-4 rounded-lg mb-8 flex justify-between items-center">
    <div className="text-white font-bold text-xl">JobFinder</div>
    <div>
      <span className="text-gray-300">Welcome, {mockUser.name}</span>
    </div>
  </nav>
);
// --- END MOCK DATA ---

// Importing icons from their respective libraries
import { Briefcase, MapPin, Calendar, DollarSign, Users } from "lucide-react";

// Replacing the imported icon with an inline SVG to remove the dependency.
const RiChatVoiceAiFill = (props) => (
  <svg
    {...props}
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 24 24"
    height="1em"
    width="1em"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.984 12.984C19.984 13.531 19.531 13.984 18.984 13.984H15C14.453 13.984 14.016 13.531 14.016 12.984V11.016C14.016 10.469 14.453 10.016 15 10.016H18.984C19.531 10.016 19.984 10.469 19.984 11.016V12.984ZM12.984 13.984C12.438 13.984 12 13.531 12 12.984V11.016C12 10.469 12.438 10.016 12.984 10.016H13.5V5.016C13.5 4.469 13.047 4.016 12.5 4.016H11.5C10.953 4.016 10.5 4.469 10.5 5.016V10.016H11.016C11.562 10.016 12 10.469 12 11.016V12.984C12 13.531 11.562 13.984 11.016 13.984H9.984C9.438 13.984 9 13.531 9 12.984V11.016C9 10.469 9.438 10.016 9.984 10.016H10.5V5.016C10.5 4.469 10.047 4.016 9.5 4.016H8.5C7.953 4.016 7.5 4.469 7.5 5.016V10.016H8.016C8.562 10.016 9 10.469 9 11.016V12.984C9 13.531 8.562 13.984 8.016 13.984H6.984C6.438 13.984 6 13.531 6 12.984V11.016C6 10.469 6.438 10.016 6.984 10.016H7.5V5.016C7.5 4.469 7.047 4.016 6.5 4.016H5.516C4.969 4.016 4.516 4.469 4.516 5.016V12.984C4.516 13.531 4.969 13.984 5.516 13.984H6.984V15.984C6.984 16.531 6.531 16.984 5.984 16.984H5.016C4.469 16.984 4.016 16.531 4.016 15.984V15H3.5C2.672 15 2.016 15.672 2.016 16.5V18.984C2.016 19.531 2.469 19.984 3.016 19.984H21C21.547 19.984 21.984 19.531 21.984 18.984V16.5C21.984 15.672 21.328 15 20.5 15H19.984V15.984C19.984 16.531 19.531 16.984 18.984 16.984H18C17.453 16.984 17.016 16.531 17.016 15.984V13.984H18C18.547 13.984 18.984 13.531 18.984 12.984C18.984 12.438 18.547 12 18 12H17.016V5.016C17.016 4.469 16.562 4.016 16.016 4.016H15C14.453 4.016 14.016 4.469 14.016 5.016V12H12.984C12.438 12 12 12.438 12 12.984C12 13.531 12.438 13.984 12.984 13.984Z"></path>
  </svg>
);

// It's better to manage the API endpoint from a single constant or environment variable.
const API_BASE_URL = "http://localhost:2000";

// By extracting the Job Card into its own component, the main component becomes cleaner
// and the Job Card itself is reusable and easier to manage.
const JobCard = ({ job, user, onSendMembers }) => {
  // useNavigate hook provides a function to navigate programmatically.
  const navigate = useNavigate();

  // Check if the user has already applied for this job.
  const hasApplied = user?.appliedJobs?.includes(job._id);

  // Handler for the chat button.
  const handleChatClick = () => {
    const companyId = job?.company?._id;
    if (companyId) {
      onSendMembers(companyId);
      navigate(`/chat/${companyId}/Company`);
    } else {
      // Log an error if the company ID is missing to help with debugging.
      console.error("Cannot initiate chat: Company ID is missing.");
    }
  };

  // Handler for the apply button.
  const handleApplyClick = () => {
    if (job?._id) {
      navigate(`/aboutJob/${job._id}`);
    } else {
      // Log an error if the job ID is missing.
      console.error("Cannot apply: Job ID is missing.");
    }
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 p-6 border border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-1">
      {/* Hover Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          {/* Header */}
          <div className="flex-grow">
            <h3 className="text-xl font-semibold text-white truncate pr-2">
              {job.jobName || "Untitled Job"}
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              {job.company?.companyName || "Anonymous Company"}
            </p>
          </div>
          {/* Chat button with accessibility improvement */}
          <button
            onClick={handleChatClick}
            aria-label={`Chat with ${job.company?.companyName}`}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <RiChatVoiceAiFill className="text-3xl text-blue-300" />
          </button>
        </div>

        {/* Job Details */}
        <div className="space-y-3 text-sm text-gray-300">
          <p className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-green-400" />
            <span className="font-medium text-green-400">
              ₹{job.Salary || "Not Disclosed"}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-pink-400" />
            {job.Location || "Remote"}
          </p>
          <p className="flex items-center gap-2">
            <Users className="w-4 h-4 text-yellow-400" />
            {job.numberOfOpening || "1"} Openings
          </p>
          <p className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-red-400" />
            Deadline:{" "}
            <span className="text-red-300 font-medium">
              {job.deadline
                ? new Date(job.deadline).toLocaleDateString()
                : "N/A"}
            </span>
          </p>
        </div>

        {/* Skills Section */}
        {job.Skills && job.Skills.length > 0 && (
          <div className="mt-4">
            <h4 className="font-medium text-gray-200 mb-2">Skills:</h4>
            <div className="flex flex-wrap gap-2">
              {job.Skills.map((skill, i) => (
                <span
                  key={i}
                  className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Apply Button */}
        <div className="mt-6">
          {hasApplied ? (
            <button
              disabled
              className="w-full text-center px-4 py-2 rounded-lg bg-gray-600 text-white font-medium cursor-not-allowed"
            >
              ✅ Applied
            </button>
          ) : (
            <button
              onClick={handleApplyClick}
              className="block text-center w-full px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:opacity-90 transition"
            >
              Apply Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

function AllJobs() {
  // Destructuring context for user data and authentication info.
  const { alljobs, user, UserAuthentication } = useContext(Context);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(null);

  // This function sends member information to the server.
  const sendMembers = async (companyId) => {
    if (!companyId || !user?._id) {
      console.error("User ID or Company ID is missing.");
      return;
    }
    try {
      // In a real app, this would make a network request. We'll simulate it.
      console.log(
        `Sending member data for user ${user._id} to company ${companyId}`
      );
      // await axios.put(...)
    } catch (err) {
      // Improved error handling to provide more context.
      console.error("Failed to send member data:", err);
      setError("Could not connect to the chat. Please try again later.");
    }
  };

  // useMemo optimizes performance by caching the filtered jobs.
  // The filter function will only rerun if `alljobs` or `search` changes.
  const filteredJobs = useMemo(() => {
    // Ensure alljobs is an array before trying to filter it.
    if (!Array.isArray(alljobs)) return [];

    const searchTerm = search.toLowerCase();
    if (!searchTerm) return alljobs; // Return all jobs if search is empty

    return alljobs.filter((job) => {
      // Using optional chaining (?.) prevents errors if properties are missing.
      const jobNameMatch = job?.jobName?.toLowerCase().includes(searchTerm);
      const companyNameMatch = job?.company?.companyName
        ?.toLowerCase()
        .includes(searchTerm);
      const locationMatch = job?.Location?.toLowerCase().includes(searchTerm);
      const skillsMatch = job?.Skills?.some((skill) =>
        skill.toLowerCase().includes(searchTerm)
      );

      return jobNameMatch || companyNameMatch || locationMatch || skillsMatch;
    });
  }, [alljobs, search]);

  return (
    <div className="max-w-7xl mx-auto mt-12 px-4 sm:px-6 lg:px-8">
      <UserNavbar />
      <header className="text-center mb-12">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
          Explore Event Management Jobs
        </h2>
        <p className="text-gray-400 mt-2">
          Find your next opportunity from our curated list of roles.
        </p>
      </header>

      {/* Search Input with accessibility improvements */}
      <div className="flex justify-center mb-10">
        <label htmlFor="job-search" className="sr-only">
          Search for jobs
        </label>
        <input
          id="job-search"
          type="text"
          placeholder="Search jobs, companies, skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-lg px-5 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Display error message if the API call fails */}
      {error && <p className="text-center text-red-400 mb-4">{error}</p>}

      {/* Conditional rendering based on whether jobs are available */}
      {!alljobs || alljobs.length === 0 ? (
        <p className="text-gray-400 text-center text-lg">
          No jobs available at the moment. Please check back later.
        </p>
      ) : filteredJobs.length === 0 ? (
        <p className="text-gray-400 text-center text-lg">
          No jobs match your search criteria.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              user={user}
              onSendMembers={sendMembers}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// The main App component that provides context and renders the AllJobs page.
export default function App() {
  const contextValue = {
    alljobs: mockJobs,
    user: mockUser,
    UserAuthentication: "mock_auth_token",
  };

  return (
    <Context.Provider value={contextValue}>
      <AllJobs />
    </Context.Provider>
  );
}
