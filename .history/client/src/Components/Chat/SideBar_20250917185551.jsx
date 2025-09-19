import React from "react";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { Context } from "../../Context";
import { useState } from "react";

function SideBar() {
  const { id } = useParams();
  const { userMembers, setUserMembers } = useState([]);

  const getUserMembers = async () => {
    const res = await axios.get(
      `http://localhost:2000/user/`,
      { jobId },
      { headers: { Authorization: UserAuthentication } }
    );
  };

  return (
    <div className="w-[23vw] bg-zinc-400 max-h-[90vh]">
      <div>
        {userMembers.map((memb, index) => (
          <div key={index}>
            <h1>{memb._id}</h1>
            <h1>{memb.companyName}</h1>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SideBar;
