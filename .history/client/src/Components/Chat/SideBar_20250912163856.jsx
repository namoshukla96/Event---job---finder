import React from "react";
import { useParams } from "react-router-dom";

function SideBar() {
  const { id } = useParams();

  return (
    <div className="w-[30%] bg-zinc-400">
      <div></div>
    </div>
  );
}

export default SideBar;
