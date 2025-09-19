import React, { useState, useEffect, useContext } from "react";
import { IoSend } from "react-icons/io5";
import { CgAttachment } from "react-icons/cg";
import { Context } from "../../Context";
import SideBar from "./SideBar";
import { useParams } from "react-router-dom";
// No need for axios if not used elsewhere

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
        preview: URL.createObjectURL(file), // Keep for local preview before sending
      });
    }
  };

  useEffect(() => {
    if (!socket || !user?._id || !id) return;

    // Request message history
    socket.emit("getMessages", { senderId: user._id, receiverId: id });

    // Listen for the full history
    const handleMessagesHistory = (data) => {
      console.log("Message history:", data);
      setChats(data);
    };
    socket.on("messagesHistory", handleMessagesHistory);

    // Listen for new incoming messages
    const handleReceiveMessage = (data) => {
      console.log("New message received:", data);
      setChats((prev) => [...prev, data]);
    };
    socket.on("receiveMessage", handleReceiveMessage);

    // Cleanup listeners on component unmount
    return () => {
      socket.off("messagesHistory", handleMessagesHistory);
      socket.off("receiveMessage", handleReceiveMessage);
    };
  }, [socket, user?._id, id]);

  // 👇 UNCOMMENT AND USE THIS FUNCTION
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result); // Send the full Data URL
      reader.onerror = reject;
    });

  const handleSend = async () => {
    if (!form.text.trim() && !form.file) return;
    if (!socket || socket.disconnected) {
      console.error("Socket not connected");
      return;
    }

    let fileBase64 = null;
    if (form.file) {
      // 👇 AWAIT THE CONVERSION
      fileBase64 = await toBase64(form.file);
    }

    // 👇 CREATE THE CORRECT PAYLOAD
    const payload = {
      sender: user._id,
      receiver: id,
      text: form.text,
      file: fileBase64, // Send the Base64 string
      fileName: form.file?.name,
      fileType: form.file?.type,
    };

    console.log("Emitting sendMessages with payload:", payload);

    // Emit the message
    socket.emit("sendMessages", payload);

    // Reset the form state
    setForm({ text: "", file: null, preview: "" });
  };

  return (
    <div className="p-4 flex justify-around">
      <SideBar />
      <div className="h-[90vh]">
        <div className="w-[65vw] h-[70vh] bg-blue-950 overflow-y-auto p-2 rounded">
          {/* 👇 CORRECTED RENDERING LOGIC */}
          {chats.map((chat, index) => (
            <div key={index} className="mb-3">
              {/* Text Message */}
              {chat.text && (
                <p className="py-2 size-fit px-3 rounded-md max-w-sm bg-pink-300">
                  {chat.text}
                </p>
              )}

              {/* File Message - Renders if fileUrl exists */}
              {chat.fileUrl && (
                <div className="mt-2">
                  {chat.fileType?.startsWith("image") ? (
                    // Display image
                    <a
                      href={chat.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={chat.fileUrl}
                        alt={chat.fileName || "uploaded image"}
                        className="w-48 h-48 object-cover rounded-md"
                      />
                    </a>
                  ) : (
                    // Display a link for other file types
                    <div className="flex items-center space-x-3 bg-gray-200 shadow rounded-lg p-2 max-w-sm">
                      <span className="bg-gray-400 text-white px-2 py-1 rounded">
                        📄
                      </span>
                      <a
                        href={chat.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download={chat.fileName}
                        className="text-sm text-blue-600 font-medium truncate hover:underline"
                      >
                        {chat.fileName || "Download File"}
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="flex items-center space-x-2 mt-3 bg-white p-2 rounded-full shadow">
          <label className="cursor-pointer text-gray-500 hover:text-blue-600">
            <CgAttachment size={22} />
            <input type="file" onChange={handleFileChange} className="hidden" />
          </label>
          <input
            type="text"
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
            placeholder="Type a message"
            className="flex-1 outline-none px-3 py-2 rounded-full bg-gray-100"
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="bg-green-600 text-white p-2 rounded-full hover:bg-green-700"
          >
            <IoSend size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatBox;
