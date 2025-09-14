const mongoose = require("mongoose");
const date = new Date().toString().slice(0, 21);

const ChatSchema = new mongoose.Schema({
  messages: {
    type: String,
    required: true,
    minlength: 1,
  },
  date: {
    type: String,
    default: date,
  },
});
const ChatModel = mongoose.model("Chat", ChatSchema);
module.exports = ChatModel;
