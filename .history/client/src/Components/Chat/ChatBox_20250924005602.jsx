import React, { useState, useEffect, useContext, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { CgAttachment } from "react-icons/cg";
import { Context } from "../../Context";
import SideBar from "./SideBar";
import { useParams } from "react-router-dom";

function ChatBox() {
  const { socket, user, company } = useContext(Context);
  const { id, type } = useParams(); // /chat/:id/:type

  const [chats, setChats] = useState([]);
  const [form, setForm] = useState({ text: "", file: null, preview: "" });
  const [currentSender, setCurrentSender] = useState(null);
  const messagesEndRef = useRef(null);

  // Set current sender once user or company data is loaded
  // In ChatBox.js
  useEffect(() => {
    if (user?._id) {
      setCurrentSender({ id: user._id, model: "User" });
      console.log("Sender set to USER:", { id: user._id, model: "User" });
    } else if (company?._id) {
      setCurrentSender({ id: company._id, model: "Company" });
      // ADD THIS LINE
      console.log("Sender set to COMPANY:", {
        id: company._id,
        model: "Company",
      });
    }
  }, [user, company]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats]);

  // Convert file to Base64
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setForm({ ...form, file, preview: URL.createObjectURL(file) });
  };

  // Send message
  const handleSend = async () => {
    if (!currentSender?.id) {
      console.warn("Sender not ready yet!", currentSender);
      return;
    }

    if (!form.text.trim() && !form.file) return;
    if (!socket || socket.disconnected) return;

    let fileData = null;
    if (form.file) {
      fileData = await toBase64(form.file);
    }

    // Frontend handleSend payload
    const payload = {
      sender: currentSender, // { id, model }
      receiver: { id, model: type }, // { id, model }
      text: form.text,
      attachments: form.file
        ? { file: fileData, fileName: form.file.name, fileType: form.file.type }
        : null,
    };

    socket.emit("sendMessages", payload);
    setForm({ text: "", file: null, preview: "" });
  };

  // Fetch chat history and listen for new messages
  useEffect(() => {
    if (!socket || !currentSender?.id || !id || !type) return;

    socket.emit("getMessages", {
      senderId: currentSender.id,
      senderModel: currentSender.model,
      receiver: { id, model: type },
    });

    const historyHandler = (data) => setChats(data);
    const receiveHandler = (data) => setChats((prev) => [...prev, data]);

    socket.on("messagesHistory", historyHandler);
    socket.on("receiveMessage", receiveHandler);

    return () => {
      socket.off("messagesHistory", historyHandler);
      socket.off("receiveMessage", receiveHandler);
    };
  }, [socket, currentSender, id, type]);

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
            // FIX 2: Access the nested sender ID from the chat object.
            const isOwn = chat.sender?.id === currentSender?.id;

            return (
              <div
                key={index}
                className={`flex flex-col ${
                  isOwn ? "items-end" : "items-start"
                }`}
              >
                {/* Text */}
                {chat?.text && (
                  <p
                    className={`px-4 py-2 rounded-xl max-w-sm shadow ${
                      isOwn
                        ? "bg-[#53eafd] text-[#0d2038]"
                        : "bg-[#1a365d] text-white"
                    }`}
                  >
                    {chat.text}
                  </p>
                )}

                {/* File */}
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

        {/* Preview */}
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

        {/* Input */}
        <div className="flex items-center space-x-3 mt-4 bg-[#0d2038] border border-[#53eafd]/40 p-3 rounded-full shadow-lg">
          <label className="cursor-pointer text-[#53eafd] hover:text-white transition">
            <CgAttachment size={22} />
            <input type="file" onChange={handleFileChange} className="hidden" />
          </label>

          <input
            type="text"
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
            placeholder="Type a message..."
            className="flex-1 outline-none px-4 py-2 rounded-full bg-[#122a47] text-white placeholder-gray-400"
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
          />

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
