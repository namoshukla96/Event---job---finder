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
const Convo = require("./models/ConvoSchema")
const server = http.createServer(app)

const io = new Server(server, { cors: CorsOptions });



// Actual socket events go here
io.on('connection', (socket) => {
    console.log('⚡ User connected:', socket.id);

    // join room using userId from handshake auth
    const userId = socket.handshake?.auth?.userId;
    if (userId) {
        socket.join(userId);
        console.log(`📥 User ${userId} joined room ${userId}`);
    }
    socket.on("getMessages", async ({ senderId, receiverId }) => {
        try {
            const messages = await Convo.find({
                $or: [
                    { sender: senderId, receiver: receiverId },
                    { sender: receiverId, receiver: senderId },
                ]
            }).sort({ createdAt: 1 })
            socket.emit("messagesHistory", messages);
        } catch (error) {
            console.error('🔥 socket sendMessages error:', error);
            socket.emit('sendError', { message: error.message || 'save failed' });
        }

    })
    // NOTE: event name must match exactly what frontend emits
    socket.on('sendMessages', async (data) => {
        try {
            console.log('📨 sendMessages payload:', data);

            // call the service that handles DB + uploads (not the HTTP controller)
            const message = await saveMessage(
                { receiver: data.receiver, sender: data.sender, text: data.text },
                data.file || null
            );

            // deliver only to receiver's room
            if (data.receiver) {
                io.to(data.receiver).emit('receiveMessage', message);
                io.to(data.sender).emit("receiveMessage", message);
            }

            // ack back to sender (useful to confirm saved)
            socket.emit('messageSentAck', { success: true, message });
        } catch (err) {
            console.error('🔥 socket sendMessages error:', err);
            socket.emit('sendError', { message: err.message || 'save failed' });
        }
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