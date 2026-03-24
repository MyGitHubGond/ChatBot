function Sidebar({ chats }) {
  return (

    <div
      style={{
        width: "250px",
        background: "#202123",
        color: "white",
        height: "100vh",
      }}
    >

      <h3>Chatbot</h3>

      {chats.map((c, i) => (
        <p key={i}>
          {c.message}
        </p>
      ))}

    </div>
  );
}

export default Sidebar;