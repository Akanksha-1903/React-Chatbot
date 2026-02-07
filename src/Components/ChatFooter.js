import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFaceSmile } from "@fortawesome/free-regular-svg-icons";
import { faPaperclip } from "@fortawesome/free-solid-svg-icons";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import React from "react";

export default function ChatFooter({ input, setInput, sendMessage }) {
  return (
    <div
      className="d-flex align-items-center p-3"
      style={{
        borderTop: "1px solid #eee",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
      }}
    >
      <input
        className="form-control"
        placeholder="Write a message"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        type="text"
        style={{ borderRadius: "20px", width: "250px" }}
      />
      <FontAwesomeIcon
        icon={faFaceSmile}
        className="text-muted"
        style={{ fontSize: "20px" }}
      />
      <FontAwesomeIcon
        icon={faPaperclip}
        className="text-muted"
        style={{ fontSize: "18px", fontWeight: "80" }}
      />
      <button
        onClick={sendMessage}
        className="text-muted"
        style={{
          transform: "rotate(45deg)",
          border: "none",
          backgroundColor: "#ffffff",
          fontSize: "18px",
        }}
      >
        <FontAwesomeIcon icon={faPaperPlane} />
      </button>
    </div>
  );
}
