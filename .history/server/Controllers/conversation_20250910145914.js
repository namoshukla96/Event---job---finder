const uploadCloundinary = require("../feature");
const Convo = require("../models/ConvoSchema")

const convoo = async (req,res) => {
    try {
        const {receiver, sender, text} = req.body
        const{file} = req.file
if(!receiver||!sender||text.trim().length===0){
     return res.status(400).msg({msg:"invalid credentials"})
}
        const attachments = await uploadCloundinary(file[0],"file","raw")
        const converstation = await Convo.create({receiver,sender,chat:text,attachments})
        return res.status(200).msg({converstation,msg:"chat saved successfully"})
    
    } catch (error) {
        console.log(error); 
        
    }
}


module.exports={convoo  }