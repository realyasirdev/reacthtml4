import React from "react";

function NewListItem({ lines }) {
  return (
    <div style={{ fontFamily: "monospace", fontSize: 15, marginBottom: 16 }}>
      {lines.map((line, i) => (
        <p key={i} style={{ margin: 0, paddingLeft: i > 0 ? 60 : 0 }}>{line}</p>
      ))}
    </div>
  );
}

export default NewListItem;