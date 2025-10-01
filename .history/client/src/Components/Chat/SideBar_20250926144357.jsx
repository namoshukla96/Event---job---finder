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

  // ✅ fetch user members (companies the user belongs to)
  const getUserMembers = async () => {
    try {
      const res = await axios.get("http://localhost:2000/user/getMembers", {
        params: { userId },
        headers: { Authorization: UserAuthentication },
      });
      setUserMembers(res.data.members || []);
      console.log("user members:", res.data.members);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // ✅ fetch company members (users inside the company)
  const getCompanyMembers = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/company/getMembers/${compId}`,
        {
          headers: { Authorization: Authentication },
        }
      );
      setCompMembers(res.data.comp?.members || []);
      console.log("company members:", res.data.comp?.members);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // ✅ Only fetch according to login type
  useEffect(() => {
    if (user?._id) {
      getUserMembers();
    } else if (company?._id) {
      getCompanyMembers();
    }
  }, [user, company]);

  return (
    <div className="w-[23vw] bg-[#0d2038] max-h-[90vh] overflow-y-auto p-4 rounded-2xl shadow-lg">
      <h2 className="text-[#53eafd] text-xl font-bold mb-4 border-b border-[#53eafd]/40 pb-2">
        {user ? "Your Companies" : "Your Users"}
      </h2>

      <div className="space-y-3">
        {/* Render companies for a user */}
        {user &&
          userMembers.map((memb, index) => (
            <Link to={`/chat/${memb._id}/Company`} key={index}>
              <div className="p-3 my-2 rounded-xl bg-[#122a47] border border-[#53eafd]/30 hover:bg-[#1a365d] hover:border-[#53eafd] transition duration-300 cursor-pointer">
                <h1 className="text-white font-semibold">{memb.companyName}</h1>
              </div>
            </Link>
          ))}

        {/* Render users for a company */}
        {company &&
          compMembers.map((memb, index) => (
            <Link
              to={`/chat/${memb._id}/User`}
              key={index}
              className="p-3 my-2 rounded-xl bg-[#122a47] border border-[#53eafd]/30 hover:bg-[#1a365d] hover:border-[#53eafd] transition duration-300 cursor-pointer"
            >
              <h1 className="text-white font-semibold">{memb.username}</h1>
            </Link>
          ))}
      </div>
    </div>
  );
}

export default SideBar;
