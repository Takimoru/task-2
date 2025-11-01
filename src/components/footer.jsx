import React from "react";
import { useCount } from "../context";

export default function Footer() {
  const { deletedCount } = useCount();

  return (
    <footer
      style={{
        background: "#6c757d",
        color: "white",
        padding: "15px",
        textAlign: "center",
        position: "fixed",
        bottom: 0,
        width: "100%",
      }}
    >
      <p>Jumlah task yang dihapus: {deletedCount}</p>
    </footer>
  );
}
