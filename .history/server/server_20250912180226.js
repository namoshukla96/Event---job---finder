require("dotenv").config()
const express = require("express")
const connection = require("./db/db")
const cloudinary = require("cloudinary").v2
const jobRouter = require("./Routers/jobRouter")
const userRouter = require("./Routers/UserRouter")
const companyRouter = require("./Routers/companyRouter")
const convoRouter = require("./Routers/convoRouter")
const cors = require("cors")
const { saveMessage } = require("./services/convoService");
const app = express()
const { Server } = require("socket.io")
const http = require("http")
app.use(express.json())
const CorsOptions = {
    origin: "http://localhost:5173",
    methods: ["PUT", "DELETE", "POST", "GET", "PATCH"],
    credentials: true
}
app.use(cors(CorsOptions))

const { convoo } = require("./Controllers/conversation")
const server = http.createServer(app)

const io = new Server(server, { cors: CorsOptions });

io.on("connection", (socket) => {
    console.log("⚡ User connected:", socket.id);

    socket.on("sendMessages", async (data) => {
        try {
            const message = await saveMessage(data);  // ✅ works with plain object
            io.to(data.receiver).emit("receiveMessage", message);
        } catch (error) {
            console.error("Error saving message:", error);
            socket.emit("errorMessage", "Message could not be saved");
        }
    });

    socket.on("disconnect", () => {
        console.log("❌ User disconnected:", socket.id);
    });
});

// Actual socket events go here
io.on("connection", (socket) => {
    console.log("⚡ User connected:", socket.id);

    // When user connects, join their room using their ID
    const userId = socket.handshake.auth?.userId;
    if (userId) {
        socket.join(userId);
        console.log(`📌 User ${userId} joined their room`);
    }

    // When user sends a message
    socket.on("sendMessages", async (data) => {
        const message = await convoo(data); // save to DB
        io.to(data.receiver).emit("receiveMessage", message); // deliver to receiver only
    });

    socket.on("disconnect", () => {
        console.log("❌ User disconnected:", socket.id);
    });
});


cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET_KEY
})

app.use("/job", jobRouter)
app.use("/user", userRouter)
app.use("/company", companyRouter)
app.use("/convo", convoRouter)






connection().then(() => {
    server.listen(process.env.PORT, () => {
        console.log("server is running on ", process.env.PORT);
    })
}

) 