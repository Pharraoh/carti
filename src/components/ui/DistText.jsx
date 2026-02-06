import React from "react";
import "./Dist.css";

export default function IamMusic({ text = "I AM MUSIC" }) {
  return (
    <div className="wrapper">
      <h2 className="text main">{text}</h2>
      <h2 className="text shadow">{text}</h2>
    </div>
  );
}
