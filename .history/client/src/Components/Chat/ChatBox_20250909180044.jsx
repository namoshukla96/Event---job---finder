import React, { useContext, useEffect, useState } from "react";

import { CgAttachment } from "react-icons/cg";

function ChatBox() {
  const [form, setForm] = useState({ text: "", file: null });
  return (
    <div>
      <div></div>
      <div>
        {" "}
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
      </div>
    </div>
  );
}

export default ChatBox;
