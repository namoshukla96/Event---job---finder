import React from "react";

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
      </div>
    </div>
  );
}

export default ChatBox;
