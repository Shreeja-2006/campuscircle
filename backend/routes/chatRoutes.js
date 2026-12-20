
const express = require("express");
const router = express.Router();

const {
    sendMessage,
    getMessages
} = require("../controllers/chatController");

router.post("/send", sendMessage);
router.get("/:chatId", getMessages);

module.exports = router;
