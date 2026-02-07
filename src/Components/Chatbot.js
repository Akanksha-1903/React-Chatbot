import React, { useState } from "react";
import ChatHeader from "./ChatHeader";
import ChatFooter from "./ChatFooter";
import ChatSection from "./ChatSection";
import ChatUserInfo from "./ChatUserInfo";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello Nice" },
    {
      sender: "bot",
      text:
        "Welcome to LiveChat. Pick a topic from the list or type your question!",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");
  };

  return (
    <div className="d-flex justify-content-center mt-4">
      <div
        className="shadow"
        style={{
          width: "400px",
          borderRadius: "20px",
          backgroundColor: "white",
          overflow: "hidden",
          border: "1px solid #ddd",
        }}
      >
        <ChatHeader />
        <ChatUserInfo />
        <ChatSection messages={messages} />
        <ChatFooter
          input={input}
          setInput={setInput}
          sendMessage={sendMessage}
        />

        <div
          className="text-center p-2"
          style={{
            fontSize: "12px",
            color: "gray",
            borderTop: "1px solid #eee",
          }}
        >
          Powered by{" "}
          <span style={{ color: "#f56620", fontWeight: "700" }}>CLIDE</span>
          <span style={{ color: "black", fontWeight: "700" }} > Group</span>
        </div>
      </div>
    </div>
  );
}
