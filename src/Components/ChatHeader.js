import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faXmark, faEllipsis} from "@fortawesome/free-solid-svg-icons";
import React from "react";

export default function ChatHeader() {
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
      <FontAwesomeIcon icon={faEllipsis} style={{ fontSize: "20px", cursor: "pointer" }}/>
      <h5 className="text-center mb-0" style={{ fontWeight: "350", width: "250px", fontSize: "16px"}}>
        Chat with us!
      </h5>
      <FontAwesomeIcon icon={faMinus} style={{ fontSize: "15px", cursor: "pointer" }}/>
      <FontAwesomeIcon icon={faXmark} style={{fontSize: "15px", cursor: "pointer"}}/>
    </div>
  );
}
