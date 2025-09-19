// services/convoService.js
const Convo = require('../models/ConvoSchema'); // adapt path if needed
const uploadCloudinary = require('../feature');  // your upload helper

const saveMessage = async (data, file = null) => {
    try {
        let attachments = null;
        if (file) {
            // file could be either a path or an object depending on how you pass it.
            // If file is a path: uploadCloudinary(file.path, 'file', 'raw')
            // If you instead send a buffer/URL from client, adapt accordingly.
            attachments = await uploadCloudinary(file.path || file, 'file', 'raw');
        }

        const message = await Convo.create({
            receiver: data.receiver,
            sender: data.sender,
            chat: data.text,
            attachments,
            createdAt: new Date()
        });

        return message;
    } catch (err) {
        console.error('convoService.saveMessage error:', err);
        throw err;
    }
};

module.exports = { saveMessage };