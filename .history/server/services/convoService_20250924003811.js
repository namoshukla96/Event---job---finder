const mongoose = require("mongoose");

const ConvoSchema = new mongoose.Schema({
    sender: {
        id: { type: mongoose.Schema.Types.ObjectId, required: true },
        // FIX: Capitalize 'Company'
        model: { type: String, enum: ["User", "Company"], required: true },
    },
    receiver: {
        id: { type: mongoose.Schema.Types.ObjectId, required: true },
        // FIX: Capitalize 'Company'
        model: { type: String, enum: ["User", "Company"], required: true },
    },
    chat: {
        type: String
    },
    attachments: [{
        url: { type: String, required: true },
        public_id: { type: String, required: true },
        fileType: { type: String },
        fileName: { type: String }
    }]
}, { timestamps: true });

const Convo = mongoose.model("Convo", ConvoSchema);
module.exports = Convo;