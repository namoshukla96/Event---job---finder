
const mongoose = require("mongoose")


const ConvoSchema = new mongoose.Schema({
    sender: {
        id: { type: mongoose.Schema.Types.ObjectId, required: true },
        model: { type: String, enum: ["User", "company"], required: true },
    },
    receiver: {
        id: { type: mongoose.Schema.Types.ObjectId, required: true },
        model: { type: String, enum: ["User", "company"], required: true },
    },

    chat: {
        type: String
    },
    attachments: [{ // Changed to an array to support multiple files
        url: {
            type: String,
            required: true
        },
        public_id: {
            type: String,
            required: true
        },
        fileType: { // Added to know how to display the file (e.g., 'image/png')
            type: String,
        },
        fileName: { // Added to show the original file name in the UI
            type: String,
        }
    }]

}, { timestamps: true })


const Convo = mongoose.model("Convo", ConvoSchema)
module.exports = Convo
