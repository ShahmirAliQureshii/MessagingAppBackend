const express = require("express");
const router = express.Router();
const ChatModel = require("../models/chat.model");

router.get("/upload", (req, res) => {
  res.render("upload");
});

router.post("/upload", async (req, res) => {
  const { messages } = req.body;
  const chatMessage = await ChatModel.create({ messages: messages, date: new Date().toString().slice(0, 21) });
  res.send(
    "Post Published: " + messages + "<br>" + '<a href="/">Go To Home</a>'
  );
});

module.exports = router;
