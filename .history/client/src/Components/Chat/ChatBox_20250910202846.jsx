import React, { useState } from "react";
import { CgAttachment } from "react-icons/cg";
import { IoSend } from "react-icons/io5";
import { MdClose } from "react-icons/md";

function ChatBox() {
  const [form, setForm] = useState({ text: "", file: null, preview: "" });

  const [chats, setChats] = useState([]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({
        ...form,
        file,
        preview: file.type.startsWith("image")
          ? URL.createObjectURL(file)
          : file.name,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setChats([
      ...chats,
      { text: form.text, file: form.file, preview: form.preview },
    ]);

    // Reset
    setForm({ text: "", file: null, preview: "" });
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-4 bg-gray-100 space-y-3">
      <div className="w-full h-[70vh] bg-blue-950 overflow-y-auto">
        {chats.map((chat, index) => (
          <div key={index}>
            {/* Text Message */}
            {chat.text && (
              <p className="py-2 px-3 size-fit my-3 ml-3 rounded-md max-w-sm bg-pink-300">
                {chat.text}
              </p>
            )}

            {/* File Message */}
            {chat.preview && (
              <div className="flex items-center space-x-3 bg-white shadow rounded-lg p-2 my-2 ml-3 max-w-md relative">
                {chat.file?.type?.startsWith("image") ? (
                  <img
                    src={chat.preview}
                    alt="uploaded"
                    className="w-32 h-32 object-cover rounded-md"
                  />
                ) : (
                  <div className="flex items-center justify-between bg-gray-100 p-3 rounded-md shadow-md w-64">
                    <div className="flex items-center space-x-2">
                      <span className="bg-gray-400 text-white px-2 py-1 rounded">
                        📄
                      </span>
                      <a
                        href={form.preview}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          // Some browsers block opening blob URLs
                          if (!form.preview.startsWith("blob:")) return;
                          const blob = new Blob([form.file], {
                            type: form.file.type,
                          });
                          const url = URL.createObjectURL(blob);
                          window.open(url, "_blank");
                        }}
                        className="text-sm text-blue-600 font-medium truncate hover:underline max-w-[120px]"
                      >
                        {form.file?.name || "File"}
                      </a>
                    </div>
                    <a
                      href={chat.preview}
                      download={chat.file?.name}
                      className="text-gray-600 hover:text-blue-700 text-lg"
                    >
                      ⬇️
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* File Preview */}
      {form.preview && (
        <div className="flex size-fit items-center space-x-3 bg-white shadow rounded-lg p-2 w-full max-w-md relative">
          {form.file?.type?.startsWith("image") ? (
            // 🖼 Image Preview
            <img
              src={form.preview}
              alt="preview"
              className="w-16 h-16 object-cover rounded-md"
            />
          ) : (
            // 📄 File Preview Card
            <div className="flex items-center justify-between bg-gray-200 p-3 rounded-md shadow-md w-64">
              <div className="flex items-center space-x-2">
                {/* File Icon */}
                <span className="bg-gray-400 text-white px-2 py-1 rounded">
                  📄
                </span>

                {/* File Name (clickable to open) */}
                <a
                  href={form.preview} // ✅ use form.preview
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 font-medium truncate hover:underline max-w-[120px]"
                >
                  {form.file?.name || "File"}
                </a>
              </div>

              {/* Download Button*/}
              <a
                href={form.preview} // ✅ use form.preview
                download={form.file?.name}
                className="text-gray-600 hover:text-blue-700 text-lg"
              >
                ⬇️
              </a>
            </div>
          )}

          {/* ❌ Close button */}
          <button
            type="button"
            onClick={() => setForm({ ...form, file: null, preview: "" })}
            className="absolute top-1 right-1 text-gray-500 hover:text-red-500"
          >
            <MdClose size={20} />
          </button>
        </div>
      )}

      {/* Chat Input */}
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
