import React from "react";
import { useCount } from "../context";

export default function Header() {
  const { countTask } = useCount();

  return (
    <header
      style={{
        background: "#007bff",
        color: "white",
        padding: "15px",
        textAlign: "center",
      }}
    >
      <h1>Todo App</h1>
      <p>jumlah task: {countTask}</p>
    </header>
  );
}
