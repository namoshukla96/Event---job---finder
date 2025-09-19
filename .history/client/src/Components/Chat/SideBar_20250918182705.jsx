import React from "react";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { Context } from "../../Context";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function SideBar() {
  const { id } = useParams();
  const [userMembers, setUserMembers] = useState([]);
  const [compMembers, setCompMembers] = useState([]);
  const { UserAuthentication, user, Authentication, company } =
    useContext(Context);

  const getUserMembers = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/user/getMembers`,
        { params: { userId: user._id } },
        { headers: { Authorization: UserAuthentication } }
      );

      setUserMembers((prev) => [...prev, res.data]);
    } catch (error) {
      console.log(error);
    }
  };

  const getCompanyMembers = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/company/getMembers`,
        { params: { compId: company._id } },
        { headers: { Authorization: Authentication } }
      );

      setCompMembers((prev) => [...prev, res.data]);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getCompanyMembers(), getUserMembers();
  }, [user, company]);

  return (
    <div className="w-[23vw] bg-zinc-400 max-h-[90vh]">
      <div>
        {user &&
          userMembers.map((memb, index) => (
            <div key={index}>
              <h1>{memb._id}</h1>
              <h1>{memb.companyName}</h1>
            </div>
          ))}
        {company &&
          userMembers.map((memb, index) => (
            <div key={index}>
              <h1>{memb._id}</h1>
              <h1>{memb.username}</h1>
            </div>
          ))}
      </div>
    </div>
  );
}

export default SideBar;
