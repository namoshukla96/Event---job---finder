import React, { useState, useEffect, useContext, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { CgAttachment } from "react-icons/cg";
import { Context } from "../../Context";
import SideBar from "./SideBar";
import { useParams } from "react-router-dom";

function ChatBox() {
  const { socket, user, company } = useContext(Context);
  const { id, type } = useParams();

  const [chats, setChats] = useState([]);
  const [form, setForm] = useState({ text: "", file: null, preview: "" });
  const [currentSender, setCurrentSender] = useState(null);
  const messagesEndRef = useRef(null);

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

  // --- FIX 1: RESTORED FILE HANDLING LOGIC ---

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
    // FIX 2: Corrected the guard clause to allow sending files without text
    if (!currentSender?.id || (!form.text.trim() && !form.file)) {
      return;
    }
    if (!socket || !socket.connected) {
      console.error("Socket is not connected. Cannot send message.");
      return;
    }

    // FIX 3: Restored the logic to process the file
    let fileData = null;
    if (form.file) {
      fileData = await toBase64(form.file);
    }

    const payload = {
      sender: currentSender,
      receiver: { id, model: type },
      text: form.text,
      // FIX 4: Correctly add attachment data to the payload
      attachments: form.file
        ? { file: fileData, fileName: form.file.name, fileType: form.file.type }
        : null,
    };

    socket.emit("sendMessages", payload);
    setForm({ text: "", file: null, preview: "" });
  };

  return (
    <div className="p-4 flex justify-around bg-[#0d2038] min-h-screen">
      <SideBar />
      <div className="flex flex-col justify-between w-[65vw] h-[90vh] bg-[#122a47] rounded-2xl shadow-lg p-4">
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
                {/* NOTE: You'll need to add rendering logic for attachments here */}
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

                {chat.attachments &&
                  chat.attachments.map((file, index) => (
                    <div key={index}>
                      <img
                        className="rounded-lg object-cover w-[10vw] h-[15vh] cursor-pointer hover:opacity-90"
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

        {/* This preview block will now work */}
        {form.preview && (
          <div className="mt-2 p-2 bg-[#0d2038] rounded-lg self-start">
            <img
              src={form.preview}
              alt="preview"
              className="w-20 h-20 object-cover rounded"
            />
            <button
              onClick={() => setForm({ ...form, file: null, preview: "" })}
              className="text-red-500 hover:text-red-700 text-xs mt-1"
            >
              Remove
            </button>
          </div>
        )}

        <div className="flex items-center space-x-3 mt-4 bg-[#0d2038] border border-[#53eafd]/40 p-3 rounded-full shadow-lg">
          <label className="cursor-pointer text-[#53eafd] hover:text-white transition">
            <CgAttachment size={22} />
            {/* FIX 5: Restored the onChange handler */}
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
