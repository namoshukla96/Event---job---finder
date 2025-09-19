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
      const res = await axios.get("http://localhost:2000/user/getMembers", {
        params: { userId },
        headers: { Authorization: UserAuthentication },
      });
      setUserMembers(res.data.members || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // ✅ fetch company members
  const getCompanyMembers = async () => {
    try {
      const res = await axios.get("http://localhost:2000/company/getMembers", {
        params: { compId },
        headers: { Authorization: Authentication },
      });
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
    <div className="w-[23vw] bg-[#0d2038] max-h-[90vh] overflow-y-auto p-4 rounded-2xl shadow-lg">
      <h2 className="text-[#53eafd] text-xl font-bold mb-4 border-b border-[#53eafd]/40 pb-2">
        {user ? "Your Companies" : "Your Users"}
      </h2>

      <div className="space-y-3">
        {/* Render user members */}
        {user &&
          userMembers.map((memb, index) => (
            <Link to={`/chat/${memb._id}`} key={index}>
              <div className="p-3 my-2 rounded-xl bg-[#122a47] border border-[#53eafd]/30 hover:bg-[#1a365d] hover:border-[#53eafd] transition duration-300 cursor-pointer">
                <h1 className="text-white font-semibold">{memb.companyName}</h1>
                <p className="text-sm text-gray-300">{memb._id}</p>
              </div>
            </Link>
          ))}

        {/* Render company members */}
        {company &&
          compMembers.map((memb, index) => (
            <div
              key={index}
              className="p-3 my-2 rounded-xl bg-[#122a47] border border-[#53eafd]/30 hover:bg-[#1a365d] hover:border-[#53eafd] transition duration-300 cursor-pointer"
            >
              <h1 className="text-white font-semibold">{memb.username}</h1>
              <p className="text-sm text-gray-300">{memb._id}</p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default SideBar;
