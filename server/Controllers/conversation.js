const uploadCloundinary = require("../feature");
const Convo = require("../models/ConvoSchema")

const { saveMessage } = require('../services/convoService');

const convoo = async (req, res) => {
    try {
        const { receiver, sender, text } = req.body;
        const file = req.file; // if using multer for uploads

        if (!receiver || !sender || !text || text.trim().length === 0) {
            return res.status(400).json({ msg: 'invalid credentials' });
        }

        const message = await saveMessage({ receiver, sender, text }, file);
        return res.status(200).json({ message, msg: 'chat saved successfully' });
    } catch (error) {
        console.error('convoo error:', error);
        return res.status(500).json({ msg: 'internal error' });
    }
};




const getChats = async (req, res) => {
    try {

        const { senderId, receiverId } = req.body

        const converstation = await Convo.find({ receiver: receiverId, sender: senderId, })
        if (!converstation) {
            return res.status(400).json({ msg: "chat is not found" })
        }
        return res.status(200).json({ converstation, msg: "chat get  successfully" })

    } catch (error) {
        console.log();

    }
}

const delChat = async (req, res) => {
    try {
        const { id } = req.body
        const converstation = await Convo.findByIdAndDelete(id)
        if (!converstation) {
            return res.status(400).json({ msg: "chat is not found" })
        }
        return res.status(200).json({ converstation, msg: "chat deleted successfully" })


    } catch (error) {
        console.log(error);

    }
}

const updateConvo = async (req, res) => {
    try {

        const { receiver, sender, text, id } = req.body
        const file = req.file
        if (!receiver || !sender || text.trim().length === 0) {
            return res.status(400).json({ msg: "invalid credentials" })
        }
        let attachments = null
        if (file) {
            attachments = await uploadCloundinary(file.path, "file", "raw")
        }
        const converstation = await Convo.findByIdAndUpdate(id, { receiver, sender, chat: text, attachments }, { new: true })
        return res.status(200).json({ converstation, msg: "chat updated successfully" })
    } catch (error) {
        console.log(error);

    }
}


module.exports = { convoo, getChats, delChat, updateConvo }