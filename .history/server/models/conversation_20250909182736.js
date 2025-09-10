const mongoose = require("mongoose")



const ConvoSchema = mongoose.Schema({
    receiver:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
     sender:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    chat:{
        type:String
    },
    attachments:[{
        url:
        public_id:
    }]

})