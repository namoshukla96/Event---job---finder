import React, { useState, useEffect, useContext } from "react";
import { IoSend } from "react-icons/io5";
import { CgAttachment } from "react-icons/cg";
import { Context } from "../../Context";
import SideBar from "./SideBar";
import { useParams } from "react-router-dom";

function ChatBox() {
  const [chats, setChats] = useState([]);
  const { socket, user } = useContext(Context);
  const [form, setForm] = useState({ text: "", file: null, preview: "" });
  const { id } = useParams();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({
        ...form,
        file,
        preview: URL.createObjectURL(file),
      });
    }
  };

  useEffect(() => {
    if (!socket || !user?._id || !id) return;

    socket.emit("getMessages", { senderId: user._id, receiverId: id });
    socket.on("messagesHistory", (data) => setChats(data));
    socket.on("receiveMessage", (data) => setChats((prev) => [...prev, data]));

    return () => {
      socket.off("messagesHistory");
      socket.off("receiveMessage");
    };
  }, [socket, user?._id, id]);

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  const handleSend = async () => {
    if (!form.text.trim() && !form.file) return;
    if (!socket || socket.disconnected) return;

    let fileData = null;
    if (form.file) fileData = await toBase64(form.file);

    const payload = {
      sender: user._id,
      receiver: id,
      text: form.text,
      file: fileData,
      fileName: form.file?.name,
      fileType: form.file?.type,
    };

    socket.emit("sendMessages", payload);
    setForm({ text: "", file: null, preview: "" });
  };

  return (
    <div className="p-4 flex justify-around bg-[#0d2038] min-h-screen">
      {/* Sidebar */}
      <SideBar />

      {/* Chat Area */}
      <div className="flex flex-col justify-between w-[65vw] h-[90vh] bg-[#122a47] rounded-2xl shadow-lg p-4">
        {/* Messages */}
        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {chats.map((chat, index) => {
            const file =
              chat.attachments && chat.attachments.length > 0
                ? chat.attachments[0]
                : null;

            return (
              <div
                key={index}
                className={`flex flex-col ${
                  chat.sender === user._id ? "items-end" : "items-start"
                }`}
              >
                {/* Text Message */}
                {chat?.chat && (
                  <p
                    className={`px-4 py-2 rounded-xl max-w-sm shadow ${
                      chat.sender === user._id
                        ? "bg-[#53eafd] text-[#0d2038]"
                        : "bg-[#1a365d] text-white"
                    }`}
                  >
                    {chat.chat}
                  </p>
                )}

                {/* File Message */}
                {file && (
                  <div className="flex items-center space-x-3 bg-[#1a365d] border border-[#53eafd]/40 shadow rounded-xl p-3 max-w-md mt-1">
                    {file.fileType?.startsWith("image") ? (
                      <img
                        src={file.url}
                        alt={file.fileName}
                        className="w-32 h-32 object-cover rounded-md border border-[#53eafd]/30"
                      />
                    ) : (
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center space-x-2">
                          <span className="bg-[#53eafd] text-[#0d2038] px-2 py-1 rounded font-bold">
                            📄
                          </span>
                          <a
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-[#53eafd] font-medium truncate hover:underline max-w-[120px]"
                          >
                            {file.fileName}
                          </a>
                        </div>
                        <a
                          href={file.url}
                          download={file.fileName}
                          className="text-[#53eafd] hover:text-white text-lg transition"
                        >
                          ⬇️
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Input Area */}
        <div className="flex items-center space-x-3 mt-4 bg-[#0d2038] border border-[#53eafd]/40 p-3 rounded-full shadow-lg">
          {/* Attachment */}
          <label className="cursor-pointer text-[#53eafd] hover:text-white transition">
            <CgAttachment size={22} />
            <input type="file" onChange={handleFileChange} className="hidden" />
          </label>

          {/* Input */}
          <input
            type="text"
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
            placeholder="Type a message..."
            className="flex-1 outline-none px-4 py-2 rounded-full bg-[#122a47] text-white placeholder-gray-400"
          />

          {/* Send Button */}
          <button
            onClick={handleSend}
            className="bg-[#53eafd] text-[#0d2038] p-3 rounded-full hover:bg-white hover:text-[#0d2038] transition"
          >
            <IoSend size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatBox;
