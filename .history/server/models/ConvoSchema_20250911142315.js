const { timeStamp } = require("console")
const mongoose = require("mongoose")
const { type } = require("os")



const ConvoSchema = new mongoose.Schema({
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    chat: {
        type: String
    },
    attachments: {
        url: { type: String },
        public_id: { type: String }
    }

}, { timestamps: true })


const Convo = mongoose.model("Convo", ConvoSchema)
module.exports = Convo
