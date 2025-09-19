import React, { useState, useEffect } from "react";
import { IoSend } from "react-icons/io5";
import { CgAttachment } from "react-icons/cg";
import { useContext } from "react";
import { Context } from "../../Context";
import SideBar from "./SideBar";
import { useParams } from "react-router-dom";
import axios from "axios";

function ChatBox() {
  const [chats, setChats] = useState([]);
  const { socket, message, user } = useContext(Context);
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
    socket.on("messagesHistory", (data) => {
      console.log(" Message history:", data);
      setChats(data);
    });

    socket.on("receiveMessage", (data) => {
      console.log("receiveMessageMereko", data);
      setChats((prev) => [...prev, data]);
    });

    return () => {
      socket.off("messagesHistory");
      socket.off("receiveMessage");
    };
  }, [socket, user?._id, id]);

  // const toBase64 = (file) =>
  //   new Promise((resolve, reject) => {
  //     const reader = new FileReader();
  //     reader.readAsDataURL(file);
  //     reader.onload = () => resolve(reader.result.split(",")[1]); // only Base64
  //     reader.onerror = reject;
  //   });

  const handleSend = async () => {
    if (!form.text.trim() && !form.file) return;

    if (!socket || socket.disconnected) {
      console.error("Socket not connected");
      return;
    }

    // let fileBase64 = null;
    // if (form.file) {
    //   fileBase64 = await toBase64(form.file);
    // }

    const payload = {
      sender: user._id,
      receiver: id,
      text: form.text,
      file: form.file, // 👈 ab base64 string bhejenge
      // fileName: form.file?.name,
      // fileType: form.file?.type,
    };

    console.log("emit sendMessages", payload);
    // Sending with ack callback
    socket.emit("sendMessages", payload, (ack) => {
      console.log("server ack:", ack);
      // You can update UI based on ack
    });

    setForm({ text: "", file: null, preview: "" });
  };

  return (
    <div className="p-4 flex justify-around ">
      <SideBar />
      {/* Chat Area */}
      <div className="h-[90vh]">
        <div className="w-[65vw] h-[70vh] bg-blue-950 overflow-y-auto p-2 rounded">
          {chats.map((chat, index) => (
            <div key={index} className="mb-3">
              {/* Text Message */}
              {chat && (
                <p className="py-2 size-fit px-3 rounded-md max-w-sm bg-pink-300">
                  {chat.chat}
                </p>
              )}

              {/* File Message */}
              {chat.preview && (
                <div className="flex items-center space-x-3 bg-white shadow rounded-lg p-2 max-w-md">
                  {chat.file?.type?.startsWith("image") ? (
                    <img
                      src={chat.attachments.url}
                      alt="uploaded"
                      className="w-32 h-32 object-cover rounded-md"
                    />
                  ) : (
                    <div className="flex items-center justify-between w-full">
                      {/* File icon + Name */}
                      <div className="flex items-center space-x-2">
                        <span className="bg-gray-400 text-white px-2 py-1 rounded">
                          📄
                        </span>
                        <a
                          href={chat.preview}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 font-medium truncate hover:underline max-w-[120px]"
                        >
                          {chat.file?.name}
                        </a>
                      </div>
                      {/* Download */}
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

        {/* WhatsApp-style Input */}
        <div className="flex items-center space-x-2 mt-3 bg-white p-2 rounded-full shadow">
          {/* Attachment Button */}
          <label className="cursor-pointer text-gray-500 hover:text-blue-600">
            <CgAttachment size={22} />
            <input type="file" onChange={handleFileChange} className="hidden" />
          </label>

          {/* Message Input */}
          <input
            type="text"
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
            placeholder="Type a message"
            className="flex-1 outline-none px-3 py-2 rounded-full bg-gray-100"
          />

          {/* Send Button */}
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
