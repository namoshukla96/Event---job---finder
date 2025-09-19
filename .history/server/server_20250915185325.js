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

    socket.on('sendMessages', async (data) => {

        try {

            console.log('📨 sendMessages payload:', data);

            let fileUrl = null;

            if (data.file) {

                const buffer = Buffer.from(data.file, "base64");



                // Wrap upload_stream in a promise

                fileUrl = await new Promise((resolve, reject) => {

                    const stream = cloudinary.uploader.upload_stream(

                        { resource_type: "raw", public_id: data.fileName },

                        (err, result) => {

                            if (err) return reject(err);

                            resolve(result.secure_url);

                        }

                    );



                    // Convert buffer to stream

                    const readable = new Readable();

                    readable._read = () => { };

                    readable.push(buffer);

                    readable.push(null);

                    readable.pipe(stream);

                });

            }





            const message = await saveMessage(

                {

                    receiver: data.receiver,

                    sender: data.sender,

                    text: data.text,

                    fileUrl: fileUrl,

                    fileType: data.fileType,

                    fileName: data.fileName

                },

                data.file || null

            );





            // ✅ Send to receiver and sender’s room (not socket again)

            io.to(data.receiver).to(data.sender).emit('receiveMessage', message);



            // Ack back only once

            socket.emit('messageSentAck', { success: true, message });



        } catch (error) {

            console.error('🔥 socket sendMessages error:', error);

            socket.emit('sendError', { message: error.message || 'Save failed' });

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