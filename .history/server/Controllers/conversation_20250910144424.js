const uploadCloundinary = require("../feature");

const convo = async (req,res) => {
    try {
        const {receiver, sender, text} = req.body
        const{file} = req.file

        const attachments = await uploadCloundinary(file[0],"file","raw")
        const converstation = await Convo.
    
    } catch (error) {
        console.log(error);
        
    }
}