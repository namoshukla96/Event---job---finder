const Convo = require('../models/ConvoSchema');

// The 'data' parameter contains the final, complete message object
const saveMessage = async (data) => {
    try {
        if (!data.sender || !data.sender.id) {
            throw new Error("Sender info missing");
        }
        if (!data.receiver || !data.receiver.id) {
            throw new Error("Receiver info missing");
        }

        const newMessage = new Convo({
            sender: {
                id: data.sender.id,
                model: data.sender.model || "User",
            },
            receiver: {
                id: data.receiver.id,
                model: data.receiver.model || "User",
            },
            chat: data.text || "",
            attachments: data.attachments || null,
        });

        await newMessage.save();
        return newMessage;
    } catch (error) {
        console.error("Database save failed in convoService:", error);
        throw error;
    }
};


module.exports = { saveMessage };