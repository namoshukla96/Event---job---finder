import React, { useContext, useEffect, useState } from "react";

import { CgAttachment } from "react-icons/cg";
import { IoSend } from "react-icons/io5";
function ChatBox() {
  const [form, setForm] = useState({ text: "", file: null });
  return (
    <div className="w-full flex items-center justify-center p-4 bg-gray-100">
      <div></div>
      <div onSubmit={}>
       
        <input
          type="text"
          placeholder="type here...."
          value={form.text}
          onChange={(e) => setForm({ ...form, text: e.target.value })}
        />
        <input
          id="file"
          type="file"
          className="hidden "
          value={form.file}
          onChange={(e) => setForm({ ...form, text: e.target.files[0] })}
        />
        <label htmlFor="file">
          <CgAttachment />
        </label>
       <button type="submit"> <IoSend /></button>
      </div>
    </div>
  );
}

export default ChatBox;
