const express = require("express");

const {
  sendMessage,
  getChats,
} = require("../controllers/chatController");

const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/send", auth, sendMessage);

router.get("/", auth, getChats);

module.exports = router;