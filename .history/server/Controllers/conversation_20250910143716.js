const uploadCloundinary = require("../feature");

const convo = async (req,res) => {
    try {
        const {receiver, sender, text} = req.body
        const{file} = req.file

        const attachments = await uploadCloundinary()
    
    } catch (error) {
        console.log(error);
        
    }
}