import React, { useContext, useState, useEffect } from "react";
import { Context } from "../../Context";
import axios from "axios";
import { Link } from "react-router-dom";
import { Users, Building2 } from "lucide-react";
import { motion } from "framer-motion";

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
    <motion.div
      initial={{ x: -70, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-[23vw] bg-[#e0e5ec] max-h-[90vh] overflow-y-auto p-5 rounded-2xl 
                 shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] border border-[#e0e5ec]"
    >
      <h2 className="text-[#6c63ff] text-2xl font-bold mb-6 border-b border-[#c3c7ce] pb-3 flex items-center gap-2">
        {user ? (
          <>
            <Building2 className="w-5 h-5 text-[#6c63ff]" /> Your Companies
          </>
        ) : (
          <>
            <Users className="w-5 h-5 text-[#6c63ff]" /> Your Users
          </>
        )}
      </h2>

      <div className="space-y-3">
        {/* Render companies for a user */}
        {user &&
          userMembers.map((memb, index) => (
            <Link to={`/chat/${memb._id}/Company`} key={index}>
              <div
                className="p-3 my-2 rounded-xl 
                            bg-[#e0e5ec] 
                            shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
                            border border-[#e0e5ec]
                            hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] 
                            hover:text-[#6c63ff]
                            transition duration-300 cursor-pointer"
              >
                <h1 className="text-[#333] font-semibold text-lg hover:text-[#6c63ff] transition duration-300">
                  {memb.companyName}
                </h1>
              </div>
            </Link>
          ))}

        {/* Render users for a company */}
        {company &&
          compMembers.map((memb, index) => (
            <Link to={`/chat/${memb._id}/User`} key={index}>
              <div
                className="p-3 my-2 rounded-xl 
                            bg-[#e0e5ec] 
                            shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
                            border border-[#e0e5ec]
                            hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] 
                            hover:text-[#6c63ff]
                            transition duration-300 cursor-pointer"
              >
                <h1 className="text-[#333] font-semibold text-lg hover:text-[#6c63ff] transition duration-300">
                  {memb.username}
                </h1>
              </div>
            </Link>
          ))}
      </div>
    </motion.div>
  );
}

export default SideBar;
