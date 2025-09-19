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
        try {
            let attachments = []; // Initialize as an empty array

            // Step 1: Handle the file upload here
            if (data.file) {
                console.log("File detected, uploading to Cloudinary...");
                const uploadResponse = await cloudinary.uploader.upload(data.file, {
                    resource_type: "auto",
                });
                console.log("Cloudinary upload successful.");

                // Step 2: Push the complete attachment object into the array
                attachments.push({
                    url: uploadResponse.secure_url,
                    public_id: uploadResponse.public_id,
                    fileType: data.fileType,
                    fileName: data.fileName,
                });
            }

            // Step 3: Prepare the final payload for the database
            const messagePayload = {
                sender: data.sender,
                receiver: data.receiver,
                text: data.text,
                attachments: attachments, // This is now a correctly formatted array
            };

            // Step 4: Call the service to save the final payload
            const savedMessage = await saveMessage(messagePayload);

            // Step 5: Emit the result to the clients
            io.to(data.receiver).to(data.sender).emit('receiveMessage', savedMessage);

        } catch (error) {
            console.error('🔥 socket sendMessages error:', error);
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