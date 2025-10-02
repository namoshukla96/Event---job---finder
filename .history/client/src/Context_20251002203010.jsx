//   const applyJob = async (id) => {
//     try {
//       const res = await axios.put(
//         `http://localhost:2000/user/applyJob/${id}`,
//         {
//           userId: user._id,
//         },
//         { headers: { Authorization: UserAuthentication } }
//       );
//       setApply((prev) => !prev);
//       console.log(res.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

import axios from "axios";
import { useContext, createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  // FIX: Initialize with null instead of {} for more reliable checks.
  const [user, setUser] = useState(null);
  const [company, setCompany] = useState(null);
  const [socket, setSocket] = useState(null);

  // Read initial tokens from localStorage.
  const [userToken, setUserToken] = useState(() =>
    localStorage.getItem("Usertoken")
  );
  const [companyToken, setCompanyToken] = useState(() =>
    localStorage.getItem("token")
  );

  // Other application state
  const [alljobs, setAllJobs] = useState([]);

  const navigate = useNavigate();

  // --- Functions to update state instantly from Login components ---
  const storeUserData = (userData) => setUser(userData);
  const storeCompanyData = (companyData) => setCompany(companyData);

  const getUserToken = (token) => {
    localStorage.setItem("Usertoken", token);
    setUserToken(token);
  };

  const getCompToken = (token) => {
    localStorage.setItem("token", token);
    setCompanyToken(token);
  };

  // --- FIX: useEffects now fetch data when tokens CHANGE (e.g., on login/logout) ---

  // Fetches user data when userToken is set.
  useEffect(() => {
    if (userToken) {
      const fetchUserData = async () => {
        try {
          const res = await axios.get(`http://localhost:2000/user/getUser`, {
            headers: { Authorization: userToken },
          });
          setUser(res.data);
        } catch (error) {
          console.error("Failed to fetch user data:", error);
          // If token is invalid, log the user out.
          localStorage.removeItem("Usertoken");
          setUserToken(null);
          setUser(null);
        }
      };
      fetchUserData();
    } else {
      setUser(null); // Clear user data on logout.
    }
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
    localStorage.removeItem("Usertoken");
    setUserToken(null);
    setUser(null);
    await navigate(`/userLogin`);
  };

  const Companylogout = async () => {
    localStorage.removeItem("companyToken");
    setCompanyToken(null);
    setCompany(null);
    await navigate("/compLogin");
  };

  return (
    <Context.Provider
      value={{
        user,
        Userlogout,
        company,
        Companylogout,
        socket,
        alljobs,
        getUserToken,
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
