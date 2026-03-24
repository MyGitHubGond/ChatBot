const Chat = require("../models/Chat");

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});


// send
exports.sendMessage = async (req, res) => {

  const message = req.body.message;

  const userId = req.user;

  const ai = await client.chat.completions.create({

    model: "gpt-3.5-turbo",

    messages: [
      { role: "user", content: message },
    ],

  });

  const reply =
    ai.choices[0].message.content;

  const chat = new Chat({
    userId,
    message,
    reply,
  });

  await chat.save();

  res.json({ reply });

};



// history
exports.getChats = async (req, res) => {

  const chats = await Chat.find({
    userId: req.user,
  });

  res.json(chats);

};