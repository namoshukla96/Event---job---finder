import axios from "axios";
import { error } from "console";
import { useContext, useState } from "react";

export const Context = useContext();

const ContextProvider = ({ children }) => {
  const [token, getToken] = useState(localStorage.getItem("token"));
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
      const response = await axios.get(`http://localhost:2000/company/`, {
        headers: {
          Authorization: Authentication,
        },
      });
    } catch (error) {
      console.log(error);
    }
  };
  <Context.Provider value={{ Authentication, getCompToken }}>
    {children}
  </Context.Provider>;
};
export default ContextProvider;
