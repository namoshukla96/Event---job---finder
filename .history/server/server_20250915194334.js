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


cloudinary.config({

    cloud_name: process.env.CLOUD_NAME,

    api_key: process.env.API_KEY,

    api_secret: process.env.API_SECRET_KEY

})

app.use(cors(CorsOptions))



const { convoo } = require("./Controllers/conversation")

const Convo = require("./models/ConvoSchema")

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



    socket.on("getMessages", async ({ senderId, receiverId }) => {

        try {

            const messages = await Convo.find({

                $or: [

                    { sender: senderId, receiver: receiverId },

                    { sender: receiverId, receiver: senderId },

                ]

            }).sort({ createdAt: 1 });



            io.to(senderId).emit("messagesHistory", messages);

            io.to(receiverId).emit("messagesHistory", messages);

        } catch (error) {

            console.error('🔥 socket getMessages error:', error);

            socket.emit('sendError', { message: error.message || 'Failed to fetch messages' });

        }

    });





    // Send a new message

    // Inside your socket.on('sendMessages', ...) handler
    socket.on('sendMessages', async (data) => {
        // Debugging logs from before...
        console.log("--- RECEIVED 'sendMessages' EVENT ---");
        console.log("Does the incoming data object have a 'file' property?", data.hasOwnProperty('file'));
        console.log("Is data.file truthy?", !!data.file);
        if (data.file) {
            console.log("First 50 characters of file data:", data.file.substring(0, 50));
        } else {
            console.log("data.file is null, undefined, or empty.");
        }
        console.log("-----------------------------------");

        try {
            let attachments = [];
            if (data.file) {
                console.log("Attempting to upload to Cloudinary...");
                const uploadResponse = await cloudinary.uploader.upload(data.file, {
                    resource_type: "auto",
                });
                console.log("Cloudinary upload SUCCESSFUL."); // Added success log

                attachments.push({
                    url: uploadResponse.secure_url,
                    public_id: uploadResponse.public_id,
                    fileType: data.fileType,
                    fileName: data.fileName,
                });
            }

            const messagePayload = {
                sender: data.sender,
                receiver: data.receiver,
                text: data.text,
                attachments: attachments,
            };

            const savedMessage = await saveMessage(messagePayload);
            io.to(data.receiver).to(data.sender).emit('receiveMessage', savedMessage);

        } catch (error) {
            // 👇 THIS IS THE MOST IMPORTANT PART
            console.error("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
            console.error("🔥 AN ERROR OCCURRED in 'sendMessages' 🔥");
            console.error("The error object is:", error);
            console.error("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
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