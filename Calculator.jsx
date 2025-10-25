import React, { useState } from "react";
import Button from "./Button";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => setInput((prev) => prev + value);
  const handleClear = () => setInput("");
  const handleDelete = () => setInput((prev) => prev.slice(0, -1));
  const handleCalculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const buttons = [
    ["7", "8", "9", "/"],
    ["4", "5", "6", "*"],
    ["1", "2", "3", "-"],
    ["0", ".", "=", "+"],
  ];

  return (
    <div
      className="card shadow-lg p-4 d-flex flex-column justify-content-between"
      style={{ width: "320px", borderRadius: "20px", minHeight: "520px" }}
    >
      <h3 className="text-center mb-3">🧮 Calculator</h3>

      <input
        type="text"
        className="form-control text-end mb-3"
        value={input}
        readOnly
        style={{ fontSize: "1.5rem", height: "60px" }}
      />

      <div className="row g-2">
        {buttons.map((row, i) => (
          <div className="col-12 d-flex justify-content-between" key={i}>
            {row.map((btn) => (
              <Button
                key={btn}
                label={btn}
                variant={btn === "=" ? "success" : "secondary"}
                onClick={() => (btn === "=" ? handleCalculate() : handleClick(btn))}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="d-flex mt-3">
        <Button label="Clear" variant="danger" onClick={handleClear} />
        <Button label="Del" variant="warning" onClick={handleDelete} />
      </div>

      {/* 👇 Added footer section */}
       <div className="text-center mt-4 text-muted" style={{ fontSize: "0.9rem" }}>
        Made with ❤️ by <strong>Mukesh!</strong>
      </div>
      
    </div>
  );
}

export default Calculator;
