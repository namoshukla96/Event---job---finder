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
        preview: URL.createObjectURL(file), // ✅ blob url
      });
    }
  };

  useEffect(() => {
    if (!socket) return;

    socket.on("receiveMessage", (data) => {
      setChats((prev) => [...prev, data]);
      console.log("receiveMessageMereko", data);
    });

    return () => socket.off("receiveMessage"); // cleanup
  }, [socket]);

  // const handleSend = async () => {
  //   if (!form.text && !form.file) return;

  //   // 1. Send to backend via socket
  //   if (socket) {
  //     socket.emit("sendMessage", {
  //       sender: user._id,
  //       receiver: id, // company/user you're chatting with
  //       text: form.text.trim(),
  //       file: form.file || null, // backend must handle uploads
  //     });
  //   }

  //   // 2. (Optional) Save in DB via REST API
  //   try {
  //     await axios.post("http://localhost:2000/convo/convo", {
  //       receiver: id,
  //       sender: user._id,
  //       text: form.text.trim(),
  //       // For file, use FormData if you're sending files, not plain JSON
  //     });
  //   } catch (err) {
  //     console.error("Failed to save message", err);
  //   }

  //   // 3. Reset form
  //   setForm({ text: "", file: null, preview: "" });
  // };
  const handleSend = () => {
    if (!form.text.trim() && !form.file) return;

    if (!socket || socket.disconnected) {
      console.error("Socket not connected");
      return;
    }

    const payload = {
      sender: user._id,
      receiver: id,
      text: form.text,
      file: form.file || null,
    };

    console.log("emit sendMessages", payload);
    // Sending with ack callback
    socket.emit("sendMessages", payload, (ack) => {
      console.log("server ack:", ack);
      // You can update UI based on ack
    });

    setForm({ text: "", file: null, preview: "" });
  };

  // const getMessages = async () => {
  //   try {
  //     const res = await axios.get(`http://localhost:2000/convo/getConvo`, {
  //       params: {
  //         senderId: user._id,
  //         receiverId: id,
  //       },
  //     });
  //     setChats(res.data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // useEffect(() => {
  //   getMessages();
  // }, [id]);

  return (
    <div className="p-4 flex justify-around ">
      <SideBar />
      {/* Chat Area */}
      <div className="h-[90vh]">
        <div className="w-[65vw] h-[70vh] bg-blue-950 overflow-y-auto p-2 rounded">
          {chats.map((chat, index) => (
            <div key={index} className="mb-3">
              {/* Text Message */}
              {chat.text && (
                <p className="py-2 size-fit px-3 rounded-md max-w-sm bg-pink-300">
                  {chat.text}
                </p>
              )}

              {/* File Message */}
              {chat.preview && (
                <div className="flex items-center space-x-3 bg-white shadow rounded-lg p-2 max-w-md">
                  {chat.file?.type?.startsWith("image") ? (
                    <img
                      src={chat.preview}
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
