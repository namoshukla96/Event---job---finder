require("dotenv").config()
const express = require("express")
const connection = require("./db/db")
const cloudinary = require("cloudinary").v2
const jobRouter = require("./Routers/jobRouter")
const userRouter = require("./Routers/UserRouter")
const companyRouter = require("./Routers/companyRouter")
const convoRouter = require("./Routers/convoRouter")
const cors = require("cors")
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

const server = http.createServer(app)

const io = new Server(server, { cors: CorsOptions })
io.use((socket, next) => {
    const token = socket.handshake.auth?.token
    if (token) {
        console.log("⚡ User connected:", socket.id);

        // Handle incoming messages
        socket.on("sendMessages", (data) => {
            console.log("Message received:", data);

            // Emit to everyone (including sender)
            io.emit("receiveMessage", data);
        });

        socket.on("disconnect", () => {
            console.log("❌ User disconnected:", socket.id);
        });
    } else {
        next(new Error("Authentication error"));
    }
})

// io.on("connection", (socket) => {

// });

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