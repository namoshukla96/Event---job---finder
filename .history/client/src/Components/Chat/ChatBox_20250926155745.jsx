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

    if (!socket || !currentSender?.id || !id || !type) return;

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

    // import axios from "axios";
    
    // import { useContext, createContext, useEffect, useState } from "react";
    // import { useNavigate } from "react-router-dom";
    // import { io } from "socket.io-client";
    
    // export const Context = createContext();
    
    // const ContextProvider = ({ children }) => {
    //   const [token, setToken] = useState(localStorage.getItem("token"));
    //   const [userToken, setUserToken] = useState(localStorage.getItem("Usertoken"));
    //   const [company, setCompany] = useState({});
    //   const [allComp, setAllComp] = useState([]);
    //   const [apply, setApply] = useState(true);
    //   const [alljobs, setAllJobs] = useState([]);
    //   const [loading, setLoading] = useState(true);
    //   const [user, setUser] = useState({});
    //   const [socket, setSocket] = useState(null);
    //   const [message, setMessage] = useState([]);
    
    //   const authToken = token || userToken;
    //   const userId = user?._id;
    //   // useEffect(() => {
    //   //   if (!user._id) return;
    
    //   //   const newSocket = io("http://localhost:2000", {
    //   //     auth: { authToken, userId },
    //   //   });
    
    //   //   setSocket(newSocket);
    
    //   //   newSocket.on("connect", () =>
    //   //     console.log("socket connected", newSocket.id)
    //   //   );
    //   //   newSocket.on("receiveMessage", (msg) => {
    //   //     console.log("receiveMessage (from server):", msg);
    //   //     // update messages state / UI here
    //   //   });
    //   //   newSocket.on("messageSentAck", (ack) => {
    //   //     console.log("message sent ack:", ack);
    //   //   });
    //   //   newSocket.on("sendError", (err) => {
    //   //     console.error("sendError from server:", err);
    //   //   });
    //   //   newSocket.on("connect_error", (err) => {
    //   //     console.error("connect_error", err);
    //   //   });
    
    //   //   return () => {
    //   //     newSocket.disconnect();
    //   //     setSocket(null);
    //   //   };
    //   // }, [user._id]);
    
    //   useEffect(() => {
    //     const loggedInEntity = user || company;
    //     const authToken = userToken || token;
    
    //     if (loggedInEntity && loggedInEntity._id && authToken) {
    //       const newSocket = io("http://localhost:2000", {
    //         auth: {
    //           token: authToken,
    //           entityId: loggedInEntity._id,
    //         },
    //       });
    
    //       setSocket(newSocket);
    //       console.log(`Socket connection initiated for ${loggedInEntity._id}`);
    
    //       newSocket.on("connect", () =>
    //         console.log("Socket connected successfully:", newSocket.id)
    //       );
    //       newSocket.on("connect_error", (err) =>
    //         console.error("Socket connection error:", err.message)
    //       );
    
    //       // Cleanup function to disconnect socket when user/company logs out
    //       return () => {
    //         newSocket.disconnect();
    //         setSocket(null);
    //       };
    //     }
    //   }, [user, company, userToken, token]);
    //   const Authentication = token;
    //   const UserAuthentication = userToken;
    
    //   const getCompToken = async (token) => {
    //     try {
    //       if (!token) {
    //         console.log("Token is missing");
    //         return;
    //       }
    //       const bearerToken = "Bearer " + token;
    //       setToken(bearerToken);
    //       localStorage.setItem("token", bearerToken);
    //     } catch (error) {
    //       console.log(error);
    //     }
    //   };
    //   const getUserToken = async (token) => {
    //     try {
    //       if (!token) {
    //         console.log("Token is missing");
    //         return;
    //       }
    //       const bearerToken = "Bearer " + token;
    //       setUserToken(bearerToken);
    //       localStorage.setItem("Usertoken", bearerToken);
    //     } catch (error) {
    //       console.log(error);
    //     }
    //   };
    
    //   const getComapny = async () => {
    //     try {
    //       const response = await axios.get(
    //         `http://localhost:2000/company/getComp`,
    //         {
    //           headers: {
    //             Authorization: Authentication,
    //           },
    //         }
    //       );
    //       setCompany(response.data);
    //     } catch (error) {
    //       console.log(error);
    //     }
    //   };
    
    //   const getAllCompany = async () => {
    //     try {
    //       const res = await axios.get(`http://localhost:2000/company/getAllComp`);
    //       setAllComp(res.data);
    //     } catch (error) {}
    //   };
    
    //   const userdata = async () => {
    //     try {
    //       const res = await axios.get(
    //         `http://localhost:2000/user/getUser`,
    
    //         { headers: { Authorization: UserAuthentication } }
    //       );
    //       setUser(res.data);
    //     } catch (error) {
    //       console.log(error);
    //     }
    //   };
    
    //   const delJob = async () => {
    //     try {
    //       const res = await axios.delete(`http://localhost:2000/job/delJob/${id}`, {
    //         headers: { Authorization: Authentication },
    //       });
    //       console.log("job deleted successfully");
    //     } catch (error) {
    //       console.log(error);
    //     }
    //   };
    
    //   const getAllJobs = async () => {
    //     try {
    //       const res = await axios.get(`http://localhost:2000/job/AllJobs`);
    //       setAllJobs(res.data.job);
    //     } catch (error) {
    //       console.log(error);
    //     }
    //   };
    
    //   const applyJob = async (id) => {
    //     try {
    //       const res = await axios.put(
    //         `http://localhost:2000/user/applyJob/${id}`,
    //         {
    //           userId: user._id,
    //         },
    //         { headers: { Authorization: UserAuthentication } }
    //       );
    //       setApply((prev) => !prev);
    //       console.log(res.data);
    //     } catch (error) {
    //       console.log(error);
    //     }
    //   };
    //   useEffect(() => {
    //     getComapny();
    //     getAllJobs();
    //     userdata();
    //   }, []);
    
    //   return (
    //     <Context.Provider
    //       value={{
    //         Authentication,
    //         getCompToken,
    //         alljobs,
    //         setAllJobs,
    //         getComapny,
    //         company,
    //         user,
    //         getAllJobs,
    //         apply,
    //         getUserToken,
    //         socket,
    //         message,
    //         setMessage,
    //         UserAuthentication,
    //         applyJob,
    //       }}
    //     >
    //       {children}
    //     </Context.Provider>
    //   );
    // };
    // export default ContextProvider;
    
    import axios from "axios";
    import { useContext, createContext, useEffect, useState } from "react";
    import { io } from "socket.io-client";
    
    export const Context = createContext();
    
    const ContextProvider = ({ children }) => {
      // FIX: Initialize with null instead of {} for more reliable checks.
      const [user, setUser] = useState(null);
      const [company, setCompany] = useState(null);
      const [socket, setSocket] = useState(null);
    
      // Read initial tokens from localStorage.
      const [userToken, setUserToken] = useState(() =>
        localStorage.getItem("Usertoken")
      );
      const [companyToken, setCompanyToken] = useState(() =>
        localStorage.getItem("token")
      );
    
      // Other application state
      const [alljobs, setAllJobs] = useState([]);
    
      // --- Functions to update state instantly from Login components ---
      const storeUserData = (userData) => setUser(userData);
      const storeCompanyData = (companyData) => setCompany(companyData);
    
      const getUserToken = (token) => {
        localStorage.setItem("Usertoken", token);
        setUserToken(token);
      };
    
      const getCompToken = (token) => {
        localStorage.setItem("token", token);
        setCompanyToken(token);
      };
    
      // --- FIX: useEffects now fetch data when tokens CHANGE (e.g., on login/logout) ---
    
      // Fetches user data when userToken is set.
      useEffect(() => {
        if (userToken) {
          const fetchUserData = async () => {
            try {
              const res = await axios.get(`http://localhost:2000/user/getUser`, {
                headers: { Authorization: userToken },
              });
              setUser(res.data);
            } catch (error) {
              console.error("Failed to fetch user data:", error);
              // If token is invalid, log the user out.
              localStorage.removeItem("Usertoken");
              setUserToken(null);
              setUser(null);
            }
          };
          fetchUserData();
        } else {
          setUser(null); // Clear user data on logout.
        }
      }, [userToken]);
    
      // Fetches company data when companyToken is set.
      useEffect(() => {
        if (companyToken) {
          const fetchCompanyData = async () => {
            try {
              const res = await axios.get(`http://localhost:2000/company/getComp`, {
                headers: { Authorization: companyToken },
              });
              setCompany(res.data);
            } catch (error) {
              console.error("Failed to fetch company data:", error);
              // If token is invalid, log the company out.
              localStorage.removeItem("token");
              setCompanyToken(null);
              setCompany(null);
            }
          };
          fetchCompanyData();
        } else {
          setCompany(null); // Clear company data on logout.
        }
      }, [companyToken]);
    
      // --- CRITICAL FIX: Socket connection for EITHER User or Company ---
    
      useEffect(() => {
        const loggedInEntity = user || company;
        const authToken = userToken || companyToken;
    
        if (loggedInEntity && loggedInEntity._id && authToken) {
          const newSocket = io("http://localhost:2000", {
            auth: {
              token: authToken,
              entityId: loggedInEntity._id,
            },
          });
    
          setSocket(newSocket);
          console.log(
            `Socket connecting for ${
              loggedInEntity.name || loggedInEntity.email
            }...`
          );
    
          newSocket.on("connect", () =>
            console.log("Socket connected:", newSocket.id)
          );
          newSocket.on("connect_error", (err) =>
            console.error("Socket connection error:", err.message)
          );
    
          // Cleanup function to disconnect socket when user/company logs out
          return () => {
            newSocket.disconnect();
            setSocket(null);
          };
        }
      }, [user, company, userToken, companyToken]); // Re-runs when user/company logs in or out.
    
      // Fetch public data like jobs once on load.
      useEffect(() => {
        const getAllJobs = async () => {
          try {
            const res = await axios.get(`http://localhost:2000/job/AllJobs`);
            setAllJobs(res.data.job || []);
          } catch (error) {
            console.error("Failed to fetch jobs:", error);
          }
        };
        getAllJobs();
      }, []);
    
      return (
        <Context.Provider
          value={{
            user,
            company,
            socket,
            alljobs,
            getUserToken,
            getCompToken,
            storeUserData, // <-- Added for instant login
            storeCompanyData, // <-- Added for instant login
            UserAuthentication: userToken,
            Authentication: companyToken,
          }}
        >
          {children}
        </Context.Provider>
      );
    };
    
    export default ContextProvider;
    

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
