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
      // FIX: Ensure the model name is capitalized to match the backend.
      setCurrentSender({ id: company._id, model: "Company" });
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
    // --- FINAL DEBUGGING STEP ---
    // This log will tell you exactly what is failing.
    console.log("--- DEBUGGING handleSend ---", {
      "1. currentSender": currentSender,
      "2. is socket object available?": !!socket,
      "3. is socket connected?": socket?.connected,
    });
    // ---------------------------------------

    if (!currentSender?.id) {
      console.warn("Sender not ready yet!", currentSender);
      return;
    }

    if (!form.text.trim() && !form.file) return;

    // This check is the most likely reason your button fails for companies.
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

  useEffect(() => {
    // --- ADD THIS DETAILED LOG ---
    console.log("--- CHATBOX PRE-FLIGHT CHECK ---", {
      "is socket available?": !!socket,
      "is currentSender ready?": !!currentSender?._id,
      "is 'id' from URL present?": id,
      "is 'type' from URL present?": type,
    });

    if (!socket || !currentSender?.id || !id || !type) {
      console.log("kuch toh nhi h ");
    }

    const payload = {
      senderId: currentSender.id,
      senderModel: currentSender.model,
      receiver: { id, model: type },
    };

    // DEBUGGING LOG 1
    console.log(
      "✅ STEP 1 [FRONTEND]: Emitting 'getMessages' with payload:",
      payload
    );
    socket.emit("getMessages", payload);

    // In ChatBox.js, inside the useEffect for fetching/receiving messages

    const historyHandler = (data) => setChats(data);

    const receiveHandler = (data) => {
      // Add this log to be 100% sure
      console.log(
        "✅ [FRONTEND CHATBOX]: 'receiveMessage' event was heard!",
        data
      );
      setChats((prev) => [...prev, data]);
    };
    socket.on("messagesHistory", historyHandler);
    socket.on("receiveMessage", receiveHandler); // This is the listener for new messages

    return () => {
      socket.off("messagesHistory", historyHandler);
      socket.off("receiveMessage", receiveHandler);
    };
  }, [socket, currentSender, id, type]);

  return (
    <div className="p-4 flex justify-around bg-[#0d2038] min-h-screen">
      <SideBar />
      <div className="flex flex-col justify-between w-[65vw] h-[90vh] bg-[#122a47] rounded-2xl shadow-lg p-4">
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {chats.map((chat, index) => {
            // FIX: Access the nested 'id' from the sender object to correctly identify your own messages.
            const isOwn = chat.sender?.id === currentSender?.id;

            return (
              <div
                key={index}
                className={`flex flex-col ${
                  isOwn ? "items-end" : "items-start"
                }`}
              >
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
                {/* File handling would go here */}
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Preview and Input sections remain the same */}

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
