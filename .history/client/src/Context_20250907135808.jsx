import axios from "axios";

import { useContext, createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [userToken, setUserToken] = useState(localStorage.getItem("Usertoken"));
  const [company, setCompany] = useState({});
  const [allComp, setAllComp] = useState([]);
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);

  const [user, setUser] = useState({});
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
  const getCompAllJobs = async (id) => {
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
  const acceptUser = async () => {
    const res = await axios.put(
      `http://localhost:2000/company/acceptUser/${id}`,
      { userId: user._id },
      {
        headers: { Authorization: Authentication },
      }
    );
  };
  const rejectUser = async () => {
    const res = await axios.put(
      `http://localhost:2000/company/rejectUser/${id}`,
      { userId: user._id },
      {
        headers: { Authorization: Authentication },
      }
    );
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

  const applyJob = async (id) => {
    try {
      const res = await axios.put(`http://localhost:2000/job/applyJob/${id}`, {
        userId: user._id,
      });
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getComapny();
    userdata();
  }, []);
  useEffect(() => {
    getCompAllJobs(company._id);
  }, []);

  return (
    <Context.Provider
      value={{
        Authentication,
        getCompToken,
        getCompAllJobs,
        getComapny,
        company,
        user,
        jobs,
        setJobs,
        getUserToken,
        applyJob,
      }}
    >
      {children}
    </Context.Provider>
  );
};
export default ContextProvider;
