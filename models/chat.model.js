const mongoose = require("mongoose");

const ChatSchema = new mongoose.Schema({
  messages: {
    type: String,
    required: true,
    minlength: 1,
  },
  date: {
    type: String,
  },
});
const ChatModel = mongoose.model("Chat", ChatSchema);
module.exports = ChatModel;
