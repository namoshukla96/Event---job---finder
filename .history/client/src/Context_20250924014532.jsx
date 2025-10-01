// import axios from "axios";

// import { useContext, createContext, useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { io } from "socket.io-client";

// export const Context = createContext();

// const ContextProvider = ({ children }) => {
//   const [token, setToken] = useState(localStorage.getItem("token"));
//   const [userToken, setUserToken] = useState(localStorage.getItem("Usertoken"));
//   const [company, setCompany] = useState({});
//   const [allComp, setAllComp] = useState([]);
//   const [apply, setApply] = useState(true);
//   const [alljobs, setAllJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [user, setUser] = useState({});
//   const [socket, setSocket] = useState(null);
//   const [message, setMessage] = useState([]);

//   const authToken = token || userToken;
//   const userId = user?._id;
//   // useEffect(() => {
//   //   if (!user._id) return;

//   //   const newSocket = io("http://localhost:2000", {
//   //     auth: { authToken, userId },
//   //   });

//   //   setSocket(newSocket);

//   //   newSocket.on("connect", () =>
//   //     console.log("socket connected", newSocket.id)
//   //   );
//   //   newSocket.on("receiveMessage", (msg) => {
//   //     console.log("receiveMessage (from server):", msg);
//   //     // update messages state / UI here
//   //   });
//   //   newSocket.on("messageSentAck", (ack) => {
//   //     console.log("message sent ack:", ack);
//   //   });
//   //   newSocket.on("sendError", (err) => {
//   //     console.error("sendError from server:", err);
//   //   });
//   //   newSocket.on("connect_error", (err) => {
//   //     console.error("connect_error", err);
//   //   });

//   //   return () => {
//   //     newSocket.disconnect();
//   //     setSocket(null);
//   //   };
//   // }, [user._id]);

//   useEffect(() => {
//     const loggedInEntity = user || company;
//     const authToken = userToken || token;

//     if (loggedInEntity && loggedInEntity._id && authToken) {
//       const newSocket = io("http://localhost:2000", {
//         auth: {
//           token: authToken,
//           entityId: loggedInEntity._id,
//         },
//       });

//       setSocket(newSocket);
//       console.log(`Socket connection initiated for ${loggedInEntity._id}`);

//       newSocket.on("connect", () =>
//         console.log("Socket connected successfully:", newSocket.id)
//       );
//       newSocket.on("connect_error", (err) =>
//         console.error("Socket connection error:", err.message)
//       );

//       // Cleanup function to disconnect socket when user/company logs out
//       return () => {
//         newSocket.disconnect();
//         setSocket(null);
//       };
//     }
//   }, [user, company, userToken, token]);
//   const Authentication = token;
//   const UserAuthentication = userToken;

//   const getCompToken = async (token) => {
//     try {
//       if (!token) {
//         console.log("Token is missing");
//         return;
//       }
//       const bearerToken = "Bearer " + token;
//       setToken(bearerToken);
//       localStorage.setItem("token", bearerToken);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   const getUserToken = async (token) => {
//     try {
//       if (!token) {
//         console.log("Token is missing");
//         return;
//       }
//       const bearerToken = "Bearer " + token;
//       setUserToken(bearerToken);
//       localStorage.setItem("Usertoken", bearerToken);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const getComapny = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:2000/company/getComp`,
//         {
//           headers: {
//             Authorization: Authentication,
//           },
//         }
//       );
//       setCompany(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const getAllCompany = async () => {
//     try {
//       const res = await axios.get(`http://localhost:2000/company/getAllComp`);
//       setAllComp(res.data);
//     } catch (error) {}
//   };

//   const userdata = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:2000/user/getUser`,

//         { headers: { Authorization: UserAuthentication } }
//       );
//       setUser(res.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const delJob = async () => {
//     try {
//       const res = await axios.delete(`http://localhost:2000/job/delJob/${id}`, {
//         headers: { Authorization: Authentication },
//       });
//       console.log("job deleted successfully");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const getAllJobs = async () => {
//     try {
//       const res = await axios.get(`http://localhost:2000/job/AllJobs`);
//       setAllJobs(res.data.job);
//     } catch (error) {
//       console.log(error);
//     }
//   };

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
//   useEffect(() => {
//     getComapny();
//     getAllJobs();
//     userdata();
//   }, []);

//   return (
//     <Context.Provider
//       value={{
//         Authentication,
//         getCompToken,
//         alljobs,
//         setAllJobs,
//         getComapny,
//         company,
//         user,
//         getAllJobs,
//         apply,
//         getUserToken,
//         socket,
//         message,
//         setMessage,
//         UserAuthentication,
//         applyJob,
//       }}
//     >
//       {children}
//     </Context.Provider>
//   );
// };
// export default ContextProvider;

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
  const [userToken, setUserToken] = useState(() =>
    localStorage.getItem("Usertoken")
  );
  const [companyToken, setCompanyToken] = useState(() =>
    localStorage.getItem("token")
  );

  // Other application state
  const [alljobs, setAllJobs] = useState([]);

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

  return (
    <Context.Provider
      value={{
        user,
        company,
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
