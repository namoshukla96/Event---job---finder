import React, { useContext, useState, useEffect } from "react";
import { Context } from "../../Context";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Users, Building2, ArrowLeft } from "lucide-react";

function SideBar() {
  const [userMembers, setUserMembers] = useState([]);
  const [compMembers, setCompMembers] = useState([]);

  const { UserAuthentication, user, Authentication, company } =
    useContext(Context);

  const userId = user?._id;
  const compId = company?._id;

  const navigate = useNavigate();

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
    <div className="w-[23vw] bg-gradient-to-b from-[#0d2038] to-[#09192c] max-h-[90vh] overflow-y-auto p-5 rounded-2xl shadow-lg border border-[#53eafd]/20 flex flex-col">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[#53eafd] font-semibold mb-6 hover:text-white bg-[#122a47] hover:bg-[#1a365d] border border-[#53eafd]/30 px-4 py-2 rounded-lg transition duration-300 shadow-md"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      <h2 className="text-[#53eafd] text-2xl font-bold mb-6 border-b border-[#53eafd]/40 pb-3 flex items-center gap-2">
        {user ? (
          <>
            <Building2 className="w-5 h-5 text-[#53eafd]" /> Your Companies
          </>
        ) : (
          <>
            <Users className="w-5 h-5 text-[#53eafd]" /> Your Users
          </>
        )}
      </h2>

      <div className="space-y-3">
        {/* Render companies for a user */}
        {user &&
          userMembers.map((memb, index) => (
            <Link to={`/chat/${memb._id}/Company`} key={index}>
              <div className="p-3 my-2 rounded-xl bg-[#122a47] border border-[#53eafd]/30 hover:bg-[#1a365d] hover:border-[#53eafd] transition duration-300 cursor-pointer shadow-md">
                <h1 className="text-white font-semibold text-lg">
                  {memb.companyName}
                </h1>
              </div>
            </Link>
          ))}

        {/* Render users for a company */}
        {company &&
          compMembers.map((memb, index) => (
            <Link to={`/chat/${memb._id}/User`} key={index}>
              <div className="p-3 my-2 rounded-xl bg-[#122a47] border border-[#53eafd]/30 hover:bg-[#1a365d] hover:border-[#53eafd] transition duration-300 cursor-pointer shadow-md">
                <h1 className="text-white font-semibold text-lg">
                  {memb.username}
                </h1>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
}

export default SideBar;
