import React, { useContext, useEffect, useState } from "react";

import { CgAttachment } from "react-icons/cg";

function ChatBox() {
  const [form, setForm] = useState({ text: "", file: "" });
  return (
    <div>
      <div></div>
      <div>
        {" "}
        <input
          type="text"
          placeholder="type here...."
          value={value.text}
          onChange={(e) => setForm({ ...form, text: e.target.value })}
        />
        <input id="file" type="file" className="" />
        <CgAttachment href="file" />
      </div>
    </div>
  );
}

export default ChatBox;
