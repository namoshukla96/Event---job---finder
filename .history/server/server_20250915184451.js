require("dotenv").config()
const express = require("express")
const connection = require("./db/db")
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
app.use(cors(CorsOptions))

const { convoo } = require("./Controllers/conversation")
const Convo = require("./models/ConvoSchema")
const server = http.createServer(app)

const io = new Server(server, { cors: CorsOptions });



// Actual socket events go here
io.on('connection', (socket) => {
    console.log('⚡ User connected:', socket.id);

    // ... your other socket listeners ('getMessages', 'disconnect') are fine ...

    // Corrected 'sendMessages' listener
    socket.on('sendMessages', async (data) => {
        try {
            console.log('📨 Receiving message payload');
            let fileUrl = null;
            let publicId = null;

            // Check if a file (as Base64) was sent
            if (data.file) {
                // Upload to Cloudinary
                const result = await cloudinary.uploader.upload(data.file, {
                    // 👇 Let Cloudinary detect the file type for better processing
                    resource_type: "auto",
                    // 👇 Give a unique name to prevent overwrites
                    public_id: `chat_assets/${Date.now()}-${data.fileName}`
                });
                fileUrl = result.secure_url;
                publicId = result.public_id;
            }

            // Save message to the database
            const messageData = {
                sender: data.sender,
                receiver: data.receiver,
                text: data.text,
                attachments: fileUrl ? [{
                    url: fileUrl,
                    public_id: publicId,
                    file_type: data.fileType,
                    file_name: data.fileName,
                }] : [],
                // Legacy fields for simpler rendering on the client
                fileUrl: fileUrl,
                fileType: data.fileType,
                fileName: data.fileName,
            };

            const savedMessage = new Convo(messageData);
            await savedMessage.save();

            // ✅ Send the saved message to both the sender and receiver
            io.to(data.receiver).to(data.sender).emit('receiveMessage', savedMessage);

        } catch (error) {
            console.error('🔥 socket sendMessages error:', error);
            // Optionally emit an error back to the sender
            socket.emit('sendError', { message: error.message || 'Failed to send message' });
        }
    });

    // ...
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