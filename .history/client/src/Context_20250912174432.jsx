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

  useEffect(() => {
    const newsocket = io("http://localhost:2000", {
      auth: {
        token:
          localStorage.getItem("token") || localStorage.getItem("Usertoken"),
        userId: user._id,
      },
    });
    setSocket(newsocket);

    newsocket.on("receiveMessage", (msg) => {
      setMessage((prev) => [...prev, msg]);
    });

    newsocket.on("errorMessage", (err) => {
      console.error("Socket error:", err);
    });

    return () => {
      newsocket.disconnect();
    };
  }, [user]);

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
