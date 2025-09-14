const express = require("express");
const router = express.Router();

const chatModel = require("../models/chat.model");

router.get("/", async(req, res) => {
  const messages = await chatModel.find();
  res.render('home', {messages});
});
module.exports = router;
