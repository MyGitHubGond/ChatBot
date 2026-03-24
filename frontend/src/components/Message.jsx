function Message({ m }) {

  if (m.message) {
    return <p>You: {m.message}</p>;
  }

  if (m.reply) {
    return <p>Bot: {m.reply}</p>;
  }

}

export default Message;