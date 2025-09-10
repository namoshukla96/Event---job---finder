import React, { useState } from "react";
import { CgAttachment } from "react-icons/cg";
import { IoSend } from "react-icons/io5";

function ChatBox() {
  const [form, setForm] = useState({ text: "", file: null, preview: "" });

  const handleFileChange = (e) => {
    setForm({
      ...form,
      file: e.target.files[0],
      preview: URL.createObjectURL(e.target.files[0]),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Message:", form.text);
    console.log("File:", form.file);
    setForm({ text: "", file: null }); // reset
  };

  return (
    <div className="w-full flex items-center justify-center p-4 bg-gray-100">
      <div>
        <div>{form.text}</div>
        <img src={form.preview || form.file} alt="" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center w-full max-w-2xl bg-white rounded-full shadow-md px-4 py-2 space-x-3"
      >
        {/* Attachment */}
        <label
          htmlFor="file"
          className="cursor-pointer text-gray-500 hover:text-purple-600 transition"
        >
          <CgAttachment size={22} />
        </label>
        <input
          id="file"
          type="file"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Text input */}
        <input
          type="text"
          placeholder="Type your message..."
          value={form.text}
          onChange={(e) => setForm({ ...form, text: e.target.value })}
          className="flex-grow outline-none px-2 text-gray-700 bg-transparent"
        />

        {/* Send button */}
        <button
          type="submit"
          className="bg-purple-500 text-white p-2 rounded-full hover:bg-purple-600 transition"
        >
          <IoSend size={20} />
        </button>
      </form>
    </div>
  );
}

export default ChatBox;
