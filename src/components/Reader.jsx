import React from "react";
import ListItem from "./ListItem.jsx";
import NewListItem from "./NewListItem.jsx";

function Reader() {
  return (
    <div style={{ padding: 20 }}>
      <ListItem lines={[
        "(a+b+c)³ = a³+b³+c³+6abc",
        "+3(a²b+ab²+b²c+bc²+c²a+ca²)"
      ]} />
      <NewListItem lines={[
        "(a₁+a₂+...aₙ)² =",
        "= a₁²+a₂²+...aₙ²+2(a₁a₂+a₁a₃+...+aₙ₋₁aₙ)"
      ]} />
    </div>
  );
}

export default Reader;