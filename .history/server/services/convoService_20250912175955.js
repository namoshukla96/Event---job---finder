const Convo = require("../models/ConvoSchema")
const uploadCloundinary = require("../feature")



const saveMessage = async (data, file = null) => {
    let attachments = null;
    if (file) {
        attachments = await uploadCloundinary(file.path, "file", "raw");
    }

    const message = await Convo.create({
        receiver: data.receiver,
        sender: data.sender,
        chat: data.text,
        attachments,
    });

    return message;
};

module.exports = { saveMessage };