import axios from "axios";
import { error } from "console";
import { useContext, useEffect, useState } from "react";

export const Context = useContext();

const ContextProvider = ({ children }) => {
  const [token, getToken] = useState(localStorage.getItem("token"));
  const [company,setCompany] = useState("") 
  const Authentication = "Bearer" + token;
  const getCompToken = async (token) => {
    try {
      if (!token) {
        console.log("Token is missing");
        return;
      }
      await getToken("Bearer" + token);
      localStorage.setItem("token", "Bearer" + token);
    } catch (error) {
      console.log(error);
    }
  };

  const getComapny = async () => {
    try {
      const response = await axios.get(`http://localhost:2000/company/getComp`, {
        headers: {
          Authorization: Authentication,
        },
      });
      setCompany(response.data)
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(()=>{
getComapny()
  },[])
  <Context.Provider value={{ Authentication, getCompToken ,company}}>
    {children}
  </Context.Provider>;
};
export default ContextProvider;
