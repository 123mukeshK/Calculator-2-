import React from "react";

function Button({ label, onClick, variant = "secondary" }) {
  return (
    <button
      className={`btn btn-${variant} flex-fill m-1`}
      onClick={onClick}
      style={{ fontSize: "1.3rem", height: "60px" }}
    >
      {label}
    </button>
  );
}

export default Button;
