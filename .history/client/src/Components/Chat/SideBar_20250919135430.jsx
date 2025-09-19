import React, { useContext, useState, useEffect } from "react";
import { Context } from "../../Context";
import axios from "axios";
import { Link } from "react-router-dom";

function SideBar() {
  const [userMembers, setUserMembers] = useState([]);
  const [compMembers, setCompMembers] = useState([]);
  const { UserAuthentication, user, Authentication, company } =
    useContext(Context);

  const userId = user?._id;
  const compId = company?._id;

  useEffect(() => {
    console.log("UserAuthentication", UserAuthentication);
    console.log("Authentication", Authentication);
  }, []);
  // ✅ fetch user members
  const getUserMembers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:2000/user/getMembers",

        {
          params: { userId },
          headers: { Authorization: UserAuthentication },
        }
      );

      setUserMembers(res.data.members || []); // assuming backend sends {members: [...]}
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // ✅ fetch company members
  const getCompanyMembers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:2000/company/getMembers",

        {
          params: { compId },
          headers: { Authorization: Authentication },
        }
      );

      setCompMembers(res.data.members || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // ✅ only run the correct one depending on context
  useEffect(() => {
    if (user?._id) {
      getUserMembers();
    } else if (company?._id) {
      getCompanyMembers();
    }
  }, [user, company]);

  return (
    <div className="w-[23vw] bg-zinc-400 max-h-[90vh] overflow-y-auto p-3">
      <div>
        {/* Render user members */}
        {user &&
          userMembers.map((memb, index) => (
            <Link to={`/`}>
              {" "}
              <div key={index} className="p-2 border-b border-zinc-300">
                <h1>{memb._id}</h1>
                <h1>{memb.companyName}</h1>
              </div>
            </Link>
          ))}

        {/* Render company members */}
        {company &&
          compMembers.map((memb, index) => (
            <div key={index} className="p-2 border-b border-zinc-300">
              <h1>{memb._id}</h1>
              <h1>{memb.username}</h1>
            </div>
          ))}
      </div>
    </div>
  );
}

export default SideBar;
