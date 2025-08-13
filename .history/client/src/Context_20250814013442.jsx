import axios from "axios";

import { useContext, createContext, useEffect, useState } from "react";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [company, setCompany] = useState({});
  const [allComp, setAllComp] = useState([]);
  const Authentication = "Bearer" + token;
  const getCompToken = async (token) => {
    try {
      if (!token) {
        console.log("Token is missing");
        return;
      }
      const bearerToken = "Bearer " + newToken;
      setToken(bearerToken);
      localStorage.setItem("token", bearerToken);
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
const user = async ()=>{
    try {
        const res = await axios.get( 
      `http://localhost:2000/user/getUser`,
     
       { headers:{Authorization:Authentication}
      }
)
    } catch (error) {
        
    }
}
  const acceptUser = async () => {
    const res = await axios.put(
      `http://localhost:2000/company/acceptUser/${id}`,
      userId:user._id,{
        headers:{Authorization:Authentication}
      }
    );
  };
  const rejectUser =async (params) => {
     const res = await axios.put(
      `http://localhost:2000/company/rejectUser/${id}`,
      userId:user._id,{
        headers:{Authorization:Authentication}
      }
    );
  }

  
  useEffect(() => {
    getComapny();
  }, [token]);
  return (
    <Context.Provider value={{ Authentication, getCompToken, company }}>
      {children}
    </Context.Provider>
  );
};
export default ContextProvider;
