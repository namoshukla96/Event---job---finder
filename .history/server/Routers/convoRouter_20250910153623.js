const express = require("express")
const router = express.Router()
const controllers = require("../Controllers/conversation")
router.route("/convo").post(multer.single("file", controllers.convoo))
router.route("/updateConvo/:id").put(multer.single("file", controllers.updateConvo))
router.route("/getConvo").get(controllers.getChats)
router.route("/delConvo").delete(controllers.delChat)


module.exports = (router)