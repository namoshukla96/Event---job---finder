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

  // Convert file to Base64 (optional, for file uploads)
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  // Handle file selection (optional, for file uploads)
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

  // Fetch chat history and listen for new messages
  useEffect(() => {
    // FIX 1: A proper guard clause with a 'return' is essential to prevent crashes.
    // This waits until the socket is ready, the sender is identified, and we know who we're chatting with.
    if (!socket || !currentSender?.id || !id || !type) {
      return;
    }

    // Request the chat history from the server
    socket.emit("getMessages", {
      senderId: currentSender.id,
      senderModel: currentSender.model,
      receiver: { id, model: type },
    });

    // Handler for receiving the full chat history
    const historyHandler = (data) => {
      setChats(data);
    };

    // Handler for receiving a new, single message in real-time
    const receiveHandler = (data) => {
      setChats((prevChats) => [...prevChats, data]);
    };

    // Set up the listeners
    socket.on("messagesHistory", historyHandler);
    socket.on("receiveMessage", receiveHandler);

    // Cleanup function to remove listeners when the component unmounts
    // or when the dependencies change, preventing memory leaks.
    return () => {
      socket.off("messagesHistory", historyHandler);
      socket.off("receiveMessage", receiveHandler);
    };
    // FIX 2: The dependency array must include all variables the effect relies on.
    // This ensures the component will re-fetch messages if you switch to a different chat.
  }, [socket, currentSender, id, type]);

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
                {/* FIX 3: Ensure this matches your database schema field name ('chat' or 'text') */}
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
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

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
