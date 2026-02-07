import React from "react";

export default function ChatSection({ messages }) {
  return (
    <div
      style={{
        height: "380px",
        overflowY: "auto",
        padding: "15px",
        backgroundColor: "#fafafa",
      }}
    >
      {messages.map((msg, index) => (
        <div key={index} className="mb-3">
          {msg.sender === "bot" ? (
            <div
              style={{
                maxWidth: "75%",
                backgroundColor: "white",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #eee",
                color: "#000",
              }}
            >
              {msg.text}
            </div>
          ) : (
            <div className="text-end">
              <div
                style={{
                  display: "inline-block",
                  maxWidth: "75%",
                  backgroundColor: "#f56620",
                  padding: "12px",
                  borderRadius: "10px",
                  color: "white",
                }}
              >
                {msg.text}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
