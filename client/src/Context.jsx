import axios from "axios";
import { useContext, createContext, useEffect, useState } from "react";

import { io } from "socket.io-client";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  // FIX: Initialize with null instead of {} for more reliable checks.
  const [user, setUser] = useState(null);
  const [company, setCompany] = useState(null);
  const [socket, setSocket] = useState(null);

  // Read initial tokens from localStorage.
  const [userToken, setuserToken] = useState(() =>
    localStorage.getItem("userToken")
  );
  const [companyToken, setCompanyToken] = useState(() =>
    localStorage.getItem("token")
  );

  // Other application state
  const [alljobs, setAllJobs] = useState([]);

  // --- Functions to update state instantly from Login components ---
  const storeUserData = (userData) => setUser(userData);
  const storeCompanyData = (companyData) => setCompany(companyData);

  const getuserToken = (token) => {
    localStorage.setItem("userToken", token);
    setuserToken(token);
  };

  const getCompToken = (token) => {
    localStorage.setItem("token", token);
    setCompanyToken(token);
  };

  // --- FIX: useEffects now fetch data when tokens CHANGE (e.g., on login/logout) ---

  // Fetches user data when userToken is set.
  useEffect(() => {
    const fetchUserData = async () => {
      if (userToken) {
        try {
          console.log("Fetching user data with token:", userToken);
          const res = await axios.get(`http://localhost:2000/user/getUser`, {
            headers: { Authorization: userToken },
          });
          console.log("User data fetched:", res.data);
          setUser(res.data);
        } catch (error) {
          console.error("Failed to fetch user data:", error);
          console.error("Error response:", error.response?.data);
          // If token is invalid, log the user out
          localStorage.removeItem("userToken");
          setuserToken(null);
          setUser(null);
        }
      } else {
        console.log("No user token, clearing user data");
        setUser(null);
      }
    };
    fetchUserData();
  }, [userToken]);

  // Fetches company data when companyToken is set.
  useEffect(() => {
    if (companyToken) {
      const fetchCompanyData = async () => {
        try {
          const res = await axios.get(`http://localhost:2000/company/getComp`, {
            headers: { Authorization: companyToken },
          });
          setCompany(res.data);
        } catch (error) {
          console.error("Failed to fetch company data:", error);
          // If token is invalid, log the company out.
          localStorage.removeItem("token");
          setCompanyToken(null);
          setCompany(null);
        }
      };
      fetchCompanyData();
    } else {
      setCompany(null); // Clear company data on logout.
    }
  }, [companyToken]);

  // --- CRITICAL FIX: Socket connection for EITHER User or Company ---

  useEffect(() => {
    const loggedInEntity = user || company;
    const authToken = userToken || companyToken;

    if (loggedInEntity && loggedInEntity._id && authToken) {
      const newSocket = io("http://localhost:2000", {
        auth: {
          token: authToken,
          entityId: loggedInEntity._id,
        },
      });

      setSocket(newSocket);
      console.log(
        `Socket connecting for ${
          loggedInEntity.name || loggedInEntity.email
        }...`
      );

      newSocket.on("connect", () =>
        console.log("Socket connected:", newSocket.id)
      );
      newSocket.on("connect_error", (err) =>
        console.error("Socket connection error:", err.message)
      );

      // Cleanup function to disconnect socket when user/company logs out
      return () => {
        newSocket.disconnect();
        setSocket(null);
      };
    }
  }, [user, company, userToken, companyToken]); // Re-runs when user/company logs in or out.

  // Fetch public data like jobs once on load.
  useEffect(() => {
    const getAllJobs = async () => {
      try {
        const res = await axios.get(`http://localhost:2000/job/AllJobs`);
        setAllJobs(res.data.job || []);
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
      }
    };
    getAllJobs();
  }, []);

  const Userlogout = async () => {
    localStorage.removeItem("userToken");
    setuserToken(null);
  };

  const Companylogout = async () => {
    localStorage.removeItem("token");
    setCompanyToken(null);
  };

  const applyJob = async (id) => {
    try {
      if (!user || !userToken) {
        throw new Error("User not authenticated");
      }
      const res = await axios.put(
        `http://localhost:2000/user/applyJob/${id}`,
        {
          userId: user._id,
        },
        { headers: { Authorization: userToken } }
      );

      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Context.Provider
      value={{
        user,
        Userlogout,
        company,
        Companylogout,
        socket,
        applyJob,
        alljobs,
        getuserToken,
        getCompToken,
        storeUserData, // <-- Added for instant login
        storeCompanyData, // <-- Added for instant login
        UserAuthentication: userToken,
        Authentication: companyToken,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;
