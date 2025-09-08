import React from "react";

export default function DialogueBox({ text, onClose }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        borderTop: "2px solid black",
        padding: "12px",
        fontFamily: "monospace",
        fontSize: "16px",
        minHeight: "64px",
      }}
    >
      <p>{text}</p>
      <p style={{ fontSize: "12px", color: "#666" }}><em>Appuie sur Entrée pour continuer</em></p>
    </div>
  );
}
