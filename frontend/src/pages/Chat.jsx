import { useState, useEffect } from "react";
import API from "../api/api";
import Sidebar from "../components/Sidebar";
import Message from "../components/Message";

function Chat() {

  const [msg, setMsg] = useState("");
  const [list, setList] = useState([]);

  const token =
    localStorage.getItem("token");


  useEffect(() => {

    const load = async () => {

      const res = await API.get(
        "/chat",
        {
          headers: { token },
        }
      );

      setList(res.data);
    };

    load();

  }, []);



  const send = async () => {

    const res = await API.post(
      "/chat/send",
      { message: msg },
      {
        headers: { token },
      }
    );

    setList([
      ...list,
      {
        message: msg,
        reply: res.data.reply,
      },
    ]);

    setMsg("");
  };


  return (

    <div style={{ display: "flex" }}>

      <Sidebar chats={list} />

      <div style={{ flex: 1, padding: 20 }}>

        <h2>AI Chatbot</h2>

        {list.map((m, i) => (
          <Message key={i} m={m} />
        ))}

        <input
          value={msg}
          onChange={(e) =>
            setMsg(e.target.value)
          }
        />

        <button onClick={send}>
          Send
        </button>

      </div>

    </div>
  );
}

export default Chat;