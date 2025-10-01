import axios from "axios";

import { useContext, createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [userToken, setUserToken] = useState(localStorage.getItem("Usertoken"));
  const [company, setCompany] = useState({});
  const [allComp, setAllComp] = useState([]);
  const [apply, setApply] = useState(true);
  const [alljobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState({});
  const [socket, setSocket] = useState(null);
  const [message, setMessage] = useState([]);

  const authToken = token || userToken;
  const userId = user?._id;
  // useEffect(() => {
  //   if (!user._id) return;

  //   const newSocket = io("http://localhost:2000", {
  //     auth: { authToken, userId },
  //   });

  //   setSocket(newSocket);

  //   newSocket.on("connect", () =>
  //     console.log("socket connected", newSocket.id)
  //   );
  //   newSocket.on("receiveMessage", (msg) => {
  //     console.log("receiveMessage (from server):", msg);
  //     // update messages state / UI here
  //   });
  //   newSocket.on("messageSentAck", (ack) => {
  //     console.log("message sent ack:", ack);
  //   });
  //   newSocket.on("sendError", (err) => {
  //     console.error("sendError from server:", err);
  //   });
  //   newSocket.on("connect_error", (err) => {
  //     console.error("connect_error", err);
  //   });

  //   return () => {
  //     newSocket.disconnect();
  //     setSocket(null);
  //   };
  // }, [user._id]);

  useEffect(() => {
    // Determine who is logged in
    const loggedInEntity = user || company;
    const authToken = userToken || companyToken;

    // Only connect if someone is logged in and has an ID and token.
    if (loggedInEntity && loggedInEntity._id && authToken) {
      const newSocket = io("http://localhost:2000", {
        // Send the correct ID and token, regardless of who is logged in.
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

      // Clean up the connection when the component unmounts or the logged-in entity changes.
      return () => {
        newSocket.disconnect();
        setSocket(null);
      };
    }
  }, [user, company, userToken, companyToken]);
  const Authentication = token;
  const UserAuthentication = userToken;

  const getCompToken = async (token) => {
    try {
      if (!token) {
        console.log("Token is missing");
        return;
      }
      const bearerToken = "Bearer " + token;
      setToken(bearerToken);
      localStorage.setItem("token", bearerToken);
    } catch (error) {
      console.log(error);
    }
  };
  const getUserToken = async (token) => {
    try {
      if (!token) {
        console.log("Token is missing");
        return;
      }
      const bearerToken = "Bearer " + token;
      setUserToken(bearerToken);
      localStorage.setItem("Usertoken", bearerToken);
    } catch (error) {
      console.log(error);
    }
  };

  const getComapny = async () => {
    try {
      const response = await axios.get(
        `http://localhost:2000/company/getComp`,
        {
          headers: {
            Authorization: Authentication,
          },
        }
      );
      setCompany(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getAllCompany = async () => {
    try {
      const res = await axios.get(`http://localhost:2000/company/getAllComp`);
      setAllComp(res.data);
    } catch (error) {}
  };

  const userdata = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/user/getUser`,

        { headers: { Authorization: UserAuthentication } }
      );
      setUser(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const delJob = async () => {
    try {
      const res = await axios.delete(`http://localhost:2000/job/delJob/${id}`, {
        headers: { Authorization: Authentication },
      });
      console.log("job deleted successfully");
    } catch (error) {
      console.log(error);
    }
  };

  const getAllJobs = async () => {
    try {
      const res = await axios.get(`http://localhost:2000/job/AllJobs`);
      setAllJobs(res.data.job);
    } catch (error) {
      console.log(error);
    }
  };

  const applyJob = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:2000/user/applyJob/${id}`,
        {
          userId: user._id,
        },
        { headers: { Authorization: UserAuthentication } }
      );
      setApply((prev) => !prev);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getComapny();
    getAllJobs();
    userdata();
  }, []);

  return (
    <Context.Provider
      value={{
        Authentication,
        getCompToken,
        alljobs,
        setAllJobs,
        getComapny,
        company,
        user,
        getAllJobs,
        apply,
        getUserToken,
        socket,
        message,
        setMessage,
        UserAuthentication,
        applyJob,
      }}
    >
      {children}
    </Context.Provider>
  );
};
export default ContextProvider;
