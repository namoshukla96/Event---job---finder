const Convo = require("../models/conversation");
const { uploadCloundinary } = require("../utils/cloudinary");

const saveMessageSocket = async (data) => {
    try {
        const { receiver, sender, text } = data;
        const file = data.file || null;

        if (!receiver || !sender || !text || text.trim().length === 0) {
            throw new Error("Invalid credentials");
        }

        let attachments = null;
        if (file) {
            attachments = await uploadCloundinary(file.path, "file", "raw");
        }

        const message = new Convo({
            receiver,
            sender,
            chat: text,
            attachments,
        });

        await message.save();
        return message;
    } catch (error) {
        console.error("❌ Socket save error:", error);
        throw error;
    }
};

module.exports = { saveMessageSocket };