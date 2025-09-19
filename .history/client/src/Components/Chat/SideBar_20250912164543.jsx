import React from "react";
import { useParams } from "react-router-dom";

function SideBar() {
  const { id } = useParams();

  return (
    <div className="w-[25vw] bg-zinc-400 max-h-[90vh]">
      <div></div>
    </div>
  );
}

export default SideBar;
