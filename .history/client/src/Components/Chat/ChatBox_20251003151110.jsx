import React, { useState, useEffect, useContext, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { CgAttachment } from "react-icons/cg";
import { Context } from "../../Context";
import SideBar from "./SideBar";
import { useNavigate, useParams } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";
import { motion } from "framer-motion";

function ChatBox() {
  const { socket, user, company } = useContext(Context);
  const { id, type } = useParams();

  const [chats, setChats] = useState([]);
  const [form, setForm] = useState({ text: "", file: null, preview: "" });
  const [currentSender, setCurrentSender] = useState(null);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  // Set current sender once user or company data is loaded
  useEffect(() => {
    if (user?._id) {
      setCurrentSender({ id: user._id, model: "User" });
    } else if (company?._id) {
      setCurrentSender({ id: company._id, model: "Company" });
    }
  }, [user, company]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats]);

  // --- EFFECT 1: Manages listeners ---
  useEffect(() => {
    if (!socket) return;
    const historyHandler = (data) => setChats(data);
    const receiveHandler = (data) =>
      setChats((prevChats) => [...prevChats, data]);
    socket.on("messagesHistory", historyHandler);
    socket.on("receiveMessage", receiveHandler);
    return () => {
      socket.off("messagesHistory", historyHandler);
      socket.off("receiveMessage", receiveHandler);
    };
  }, [socket]);

  // --- EFFECT 2: Requests the data ---
  useEffect(() => {
    if (socket && currentSender && id && type) {
      socket.emit("getMessages", {
        senderId: currentSender.id,
        senderModel: currentSender.model,
        receiver: { id, model: type },
      });
    }
  }, [socket, currentSender, id, type]);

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
    if (!currentSender?.id || (!form.text.trim() && !form.file)) {
      return;
    }
    if (!socket || !socket.connected) {
      console.error("Socket is not connected. Cannot send message.");
      return;
    }

    let fileData = null;
    if (form.file) {
      fileData = await toBase64(form.file);
    }

    const payload = {
      sender: currentSender,
      receiver: { id, model: type },
      text: form.text,
      attachments: form.file
        ? { file: fileData, fileName: form.file.name, fileType: form.file.type }
        : null,
    };

    socket.emit("sendMessages", payload);
    setForm({ text: "", file: null, preview: "" });
  };

  return (
    <div
      className="flex flex-col justify-between w- screen  max-h-[90vh] 
              bg-[#e0e5ec] rounded-2xl 
              shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] 
              p-4 border border-[#e0e5ec]"
    >
      {/* 🔹 Chat Header with Back button */}
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl 
                 text-[#53eafd] font-semibold 
                 bg-[#e0e5ec] border border-[#53eafd]/30 
                 shadow-[3px_3px_6px_#0b1a2e,-3px_-3px_6px_#1b3a5e]
                 hover:bg-[#e0e5ec] hover:text-[#53eafd] transition duration-300"
        >
          <IoMdArrowRoundBack className="text-lg" />
          Back
        </button>

        <h2 className="text-[#333] font-bold text-lg">Chat Room</h2>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="p-4 flex justify-around bg-[#e0e5ec] min-h-screen"
      >
        <SideBar />
        <div
          className="flex flex-col justify-between w-[65vw] h-[90vh] 
                    bg-[#e0e5ec] rounded-2xl 
                    shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] 
                    p-4 border border-[#e0e5ec]"
        >
          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {chats.map((chat, index) => {
              const isOwn = chat.sender?.id === currentSender?.id;
              return (
                <div
                  key={index}
                  className={`flex flex-col ${
                    isOwn ? "items-end" : "items-start"
                  }`}
                >
                  {/* Text Messages */}
                  {chat?.chat && (
                    <p
                      className={`px-4 py-2 rounded-xl max-w-sm 
                              shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
                              border border-[#e0e5ec]
                              ${
                                isOwn
                                  ? "bg-gradient-to-r from-[#6c63ff] to-[#00bfa6] text-white"
                                  : "bg-[#e0e5ec] text-[#333]"
                              }`}
                    >
                      {chat.chat}
                    </p>
                  )}

                  {/* File Attachments */}
                  {chat.attachments &&
                    chat.attachments.map((file, index) => (
                      <div key={index} className="mt-2">
                        <img
                          className="rounded-xl object-cover w-[10vw] h-[15vh] cursor-pointer 
                                  shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
                                  border border-[#e0e5ec]
                                  hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] 
                                  transition duration-300"
                          src={file.url}
                          alt={file.fileName}
                        />
                      </div>
                    ))}
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* File Preview */}
          {form.preview && (
            <div
              className="mt-2 p-3 bg-[#e0e5ec] rounded-xl self-start
                        shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
                        border border-[#e0e5ec]"
            >
              <img
                src={form.preview}
                alt="preview"
                className="w-20 h-20 object-cover rounded-lg
                        shadow-[3px_3px_6px_#c3c7ce,-3px_-3px_6px_#ffffff]"
              />
              <button
                onClick={() => setForm({ ...form, file: null, preview: "" })}
                className="text-[#ff6b6b] hover:text-[#ff5252] text-xs mt-2 font-medium
                        px-2 py-1 rounded-lg
                        bg-[#e0e5ec] 
                        shadow-[3px_3px_6px_#c3c7ce,-3px_-3px_6px_#ffffff]
                        hover:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] 
                        transition duration-300"
              >
                Remove
              </button>
            </div>
          )}

          {/* Input Area */}
          <div
            className="flex items-center space-x-3 mt-4 
                      bg-[#e0e5ec] p-3 rounded-2xl
                      shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
                      border border-[#e0e5ec]"
          >
            {/* Attachment Button */}
            <label
              className="cursor-pointer 
                          text-[#6c63ff] 
                          p-2 rounded-xl
                          bg-[#e0e5ec]
                          shadow-[3px_3px_6px_#c3c7ce,-3px_-3px_6px_#ffffff]
                          hover:shadow-[inset_3px_3px_6px_#c3c7ce,inset_-3px_-3px_6px_#ffffff] 
                          hover:text-[#00bfa6]
                          transition duration-300"
            >
              <CgAttachment size={22} />
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {/* Text Input */}
            <input
              type="text"
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
              placeholder="Type a message..."
              className="flex-1 outline-none px-4 py-3 rounded-xl 
                      bg-[#e0e5ec] text-[#333] placeholder-gray-500
                      shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff]
                      border border-[#e0e5ec]
                      focus:shadow-[inset_6px_6px_12px_#c3c7ce,inset_-6px_-6px_12px_#ffffff] 
                      transition duration-300"
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
            />

            {/* Send Button */}
            <button
              onClick={handleSend}
              className="p-3 rounded-xl 
                      bg-gradient-to-r from-[#6c63ff] to-[#00bfa6] 
                      text-white font-medium
                      shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
                      hover:shadow-[inset_4px_4px_8px_#6c63ff,inset_-4px_-4px_8px_#00bfa6] 
                      hover:scale-105
                      transition duration-300"
            >
              <IoSend size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default ChatBox;
