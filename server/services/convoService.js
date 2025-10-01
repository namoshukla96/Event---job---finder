// A utility function, maybe in a services/chatService.js file

const Convo = require('../models/ConvoSchema');
const cloudinary = require('cloudinary').v2;

async function saveMessage(data) {
    try {
        const { sender, receiver, text, attachments } = data;
        let newAttachment = null;
        // Ensure sender and receiver objects are structured correctly
        if (!sender || !sender.id || !sender.model || !receiver || !receiver.id || !receiver.model) {
            throw new Error("Invalid sender or receiver data");
        }


        if (attachments && attachments.file) {

            const result = await cloudinary.uploader.upload(attachments.file, {
                folder: 'chat_attachments', // Optional: organize uploads in Cloudinary
                resource_type: 'auto',    // Automatically detect file type (image, video, etc.)
            });
            newAttachment = {
                url: result.secure_url,
                public_id: result.public_id,
                fileType: attachments.fileType,
                fileName: attachments.fileName,
            };
        }
        const newMessage = new Convo({
            sender: {
                id: sender.id,
                model: sender.model // e.g., "User" or "Company"
            },
            receiver: {
                id: receiver.id,
                model: receiver.model
            },
            chat: text,
            attachments: newAttachment ? [newAttachment] : [], // The payload from the frontend matches this structure
        });

        await newMessage.save();

        // The saved document is what should be emitted back
        return newMessage;

    } catch (error) {
        console.error("Error saving message:", error);
        throw error; // Propagate error to the socket handler
    }
}


module.exports = saveMessage