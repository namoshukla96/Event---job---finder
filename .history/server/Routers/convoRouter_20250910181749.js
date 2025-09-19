const express = require("express")
const router = express.Router()
const upload = require("../middleware/multer")
const controllers = require("../Controllers/conversation")
router.route("/convo").post(upload.single("file", controllers.convoo))
router.route("/updateConvo/:id").put(upload.single("file", controllers.updateConvo))
router.route("/getConvo").get(controllers.getChats)
router.route("/delConvo").delete(controllers.delChat)


module.exports = router