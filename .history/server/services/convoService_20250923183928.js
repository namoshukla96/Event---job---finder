const Convo = require('../models/ConvoSchema');

// The 'data' parameter contains the final, complete message object
const saveMessage = async (data) => {
    try {
        // This function's ONLY job is to save the data it's given
        const newMessage = new Convo({
            sender: {
                id: data.sender.id,
                model: data.sender.model,
            },
            receiver: {
                id: data.receiver.id,
                model: data.receiver.model,
            },
            chat: data.text,
            attachments: data.attachments,
        });


        await newMessage.save();
        return newMessage;

    } catch (error) {
        console.error("Database save failed in convoService:", error);
        throw error; // Throw the error so the main handler can catch it
    }
};

module.exports = { saveMessage };