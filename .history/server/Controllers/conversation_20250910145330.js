const uploadCloundinary = require("../feature");
const Convo = require("../models/ConvoSchema")

const convoo = async (req,res) => {
    try {
        const {receiver, sender, text} = req.body
        const{file} = req.file

        const attachments = await uploadCloundinary(file[0],"file","raw")
        const converstation = await Convo.create({receiver,sender,chat:text,attachments})
        return res.status(200).msg({converstation,msg:"chat saved successfully"})


    
    } catch (error) {
        console.log(error);
        
    }
}