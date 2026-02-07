import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCommentDots} from "@fortawesome/free-solid-svg-icons";
import { faThumbsUp, faThumbsDown } from "@fortawesome/free-regular-svg-icons";


export default function ChatUserInfo() {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        padding: "15px",
        borderBottom: "1px solid #eee",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
      }}
    >
    
        <FontAwesomeIcon icon={faCommentDots} style={{ color: "#f56620", fontSize: "20px" }} />
        <div style={{}}>
          <h6 className="mb-0">Chatbot</h6>
          <small className="text-muted">John Support Agent</small>
        </div>
        <div style={{display: "flex", justifyContent: "space-around", alignItems: "center", width: "90px"}}>
        <FontAwesomeIcon icon={faThumbsUp} style={{ cursor: "pointer", fontSize: "20px" }} />
        <FontAwesomeIcon icon={faThumbsDown} style={{ cursor: "pointer", fontSize: "20px" }} />
        </div>
    </div>
  );
}
