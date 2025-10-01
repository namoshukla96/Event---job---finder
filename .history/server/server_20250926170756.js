require("dotenv").config()

const express = require("express")

const connection = require("./db/db")
const Convo = require("./models/ConvoSchema")

const cloudinary = require("cloudinary").v2

const jobRouter = require("./Routers/jobRouter")

const userRouter = require("./Routers/UserRouter")

const companyRouter = require("./Routers/companyRouter")

const convoRouter = require("./Routers/convoRouter")

const { Readable } = require("stream");

const cors = require("cors")

const saveMessage = require("./services/convoService");

const app = express()

const { Server } = require("socket.io")

const http = require("http")

app.use(express.json())

const CorsOptions = {

    origin: "http://localhost:5173",

    methods: ["PUT", "DELETE", "POST", "GET", "PATCH"],

    credentials: true

}


cloudinary.config({

    cloud_name: process.env.CLOUD_NAME,

    api_key: process.env.API_KEY,

    api_secret: process.env.API_SECRET_KEY

})

app.use(cors(CorsOptions))



const { convoo } = require("./Controllers/conversation")



const server = http.createServer(app)



const io = new Server(server, { cors: CorsOptions });







// Actual socket events go here

io.on('connection', (socket) => {

    console.log('⚡ User connected:', socket.id);



    const userId = socket.handshake?.auth?.userId;

    if (userId) {

        socket.join(userId);

        console.log(`📥 User ${userId} joined room ${userId}`);

    }


    console.log('⚡ User connected:', socket.id);
    const entityId = socket.handshake.auth.entityId;

    if (entityId) {
        socket.join(entityId);
        console.log(`✅ Socket ${socket.id} joined room: ${entityId}`);
    }



    socket.on("getMessages", async (data) => {
        try {
            // 1. Accept the full payload from the frontend.
            const { senderId, senderModel, receiver } = data;

            // Basic validation to ensure data is present.
            if (!senderId || !senderModel || !receiver || !receiver.id || !receiver.model) {
                throw new Error("Invalid payload for getMessages");
            }

            // 2. Use a query that works with a polymorphic schema.
            // This finds all messages between the two parties, regardless of who sent them.
            const messages = await Convo.find({
                $or: [
                    {
                        "sender.id": senderId,
                        "sender.model": senderModel,
                        "receiver.id": receiver.id,
                        "receiver.model": receiver.model,
                    },
                    {
                        "sender.id": receiver.id,
                        "sender.model": receiver.model,
                        "receiver.id": senderId,
                        "receiver.model": senderModel,
                    },
                ],
            }).sort({ createdAt: 1 });

            console.log(`✅ STEP 3 [BACKEND]: Database found ${messages.length} messages.`);

            socket.emit("messagesHistory", messages);

        } catch (error) {
            console.error('🔥 socket getMessages error:', error);
            socket.emit('sendError', { message: error.message || 'Failed to fetch messages' });
        }
    });





    // Send a new message

    // Inside your socket.on('sendMessages', ...) handler
    socket.on("sendMessages", async (data) => {
        try {
            console.log("sendMessages received:", data);

            // 1. Save the incoming message to the database
            const savedMessage = await saveMessage(data);

            // 2. --- THIS IS THE FIX ---
            // Make sure you are emitting the 'savedMessage' OBJECT, not a callback.
            if (savedMessage) {
                // Send the saved message to the receiver's private room
                socket.to(data.receiver.id).emit("receiveMessage", savedMessage);

                // Send the saved message back to the sender so their UI updates
                socket.emit("receiveMessage", savedMessage);

                console.log("Message broadcasted successfully to sender and receiver.", savedMessage);
            }

        } catch (err) {
            console.error("🔥 socket sendMessages error:", err);
            socket.emit("sendError", { message: "Failed to send message." });
        }
    });




    socket.on("disconnect", () => {

        console.log("❌ User disconnected:", socket.id);

    });

});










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