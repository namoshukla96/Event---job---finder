import React from "react";
import { useParams } from "react-router-dom";

function SideBar() {
  const { id } = useParams();
  const {userMembers, setUserMembers} = 

  return (
    <div className="w-[23vw] bg-zinc-400 max-h-[90vh]">
      <div></div>
    </div>
  );
}

export default SideBar;
