import React, { useState, useEffect, useContext, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { CgAttachment } from "react-icons/cg";
import { Context } from "../../Context";
import SideBar from "./SideBar";
import { useParams } from "react-router-dom";

function ChatBox() {
  const [chats, setChats] = useState([]);
  const { socket, user, company } = useContext(Context); // both available
  const [form, setForm] = useState({ text: "", file: null, preview: "" });
  const { id, type } = useParams(); // route: /chat/:id/:type
  const messagesEndRef = useRef(null);

  // Identify current sender (either user or company)
  const currentSender = user?._id
    ? { id: user._id, model: "User" }
    : company?._id
    ? { id: company._id, model: "Company" }
    : null;

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats]);

  const handleSend = async () => {
    if (!currentSender) {
      console.warn("❌ Sender not ready yet!");
      return;
    }
    if (!form.text.trim() && !form.file) return;
    if (!socket || socket.disconnected) return;

    let fileData = null;
    if (form.file) fileData = await toBase64(form.file);

    const payload = {
      sender: currentSender,
      receiver: { id, model: type },
      text: form.text,
      attachments: form.file
        ? { file: fileData, fileName: form.file.name, fileType: form.file.type }
        : null,
    };

    console.log("📨 Sending payload:", payload);

    socket.emit("sendMessages", payload);
    setForm({ text: "", file: null, preview: "" });
  };

  useEffect(() => {
    if (!socket || !currentSender?.id || !id || !type) return;

    console.log("📥 Fetching messages for:", {
      sender: currentSender,
      receiver: { id, model: type },
    });

    // fetch history
    socket.emit("getMessages", {
      sender: currentSender,
      receiver: { id, model: type },
    });

    socket.on("messagesHistory", (data) => {
      console.log("📜 History received:", data);
      setChats(data);
    });

    socket.on("receiveMessage", (data) => {
      console.log("📩 New message received:", data);
      setChats((prev) => [...prev, data]);
    });

    return () => {
      socket.off("messagesHistory");
      socket.off("receiveMessage");
    };
  }, [socket, currentSender, id, type]);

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
      sender: currentSender,
      receiver: { id, model: type }, // FIX: model always included
      text: form.text,
      attachments: form.file
        ? {
            file: fileData,
            fileName: form.file.name,
            fileType: form.file.type,
          }
        : null,
    };

    console.log("📨 Sending payload:", payload);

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
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {chats.map((chat, index) => {
            const file = chat.attachments || null;
            const isOwn = chat.sender?.id === currentSender.id;

            return (
              <div
                key={index}
                className={`flex flex-col ${
                  isOwn ? "items-end" : "items-start"
                }`}
              >
                {/* Text Message */}
                {chat?.chat && (
                  <p
                    className={`px-4 py-2 rounded-xl max-w-sm shadow ${
                      isOwn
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
                        src={file.url || file.file}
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
                            href={file.url || file.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-[#53eafd] font-medium truncate hover:underline max-w-[120px]"
                          >
                            {file.fileName}
                          </a>
                        </div>
                        <a
                          href={file.url || file.file}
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
          <div ref={messagesEndRef} />
        </div>

        {/* Preview before sending */}
        {form.preview && (
          <div className="mt-2 flex items-center space-x-3">
            <img
              src={form.preview}
              alt="preview"
              className="w-20 h-20 object-cover rounded border"
            />
            <button
              onClick={() => setForm({ ...form, file: null, preview: "" })}
              className="text-red-400 hover:text-red-600"
            >
              ✕
            </button>
          </div>
        )}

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
