import { useState } from "react";

const SyntaxConditionals = () => {
  // 1. React State: This holds the live input value.
  // We initialize it as a number (0). TS infers the type automatically!
  const [inputNumber, setInputNumber] = useState(0);

  // 2. Execute your logic on every render based on the current state
  let result: string;

  if (inputNumber !== 0 && inputNumber % 3 === 0 && inputNumber % 5 === 0) {
    result = "FizzBuzz";
  } else if (inputNumber !== 0 && inputNumber % 3 === 0) {
    result = "Fizz";
  } else if (inputNumber !== 0 && inputNumber % 5 === 0) {
    result = "Buzz";
  } else {
    result = String(inputNumber);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>📝 1. Syntax & Conditionals</h2>
      <p>Test your FizzBuzz logic live by changing the number below:</p>

      {/* Input Field Section */}
      <div style={{ marginBottom: "20px" }}>
        <label
          style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}
        >
          Enter a Number:
        </label>
        <input
          type="number"
          value={inputNumber}
          // 'e' represents the browser Event object.
          // e.target.value always returns a string, so we cast it to a Number.
          onChange={(e) => setInputNumber(Number(e.target.value))}
          style={{
            padding: "8px",
            fontSize: "16px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            width: "150px",
          }}
        />
      </div>

      {/* Result Display Section */}
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          background: result === "FizzBuzz" ? "#8be6a0" : "#e9ecef", // Dynamic color!
          borderRadius: "4px",
          border:
            result === "FizzBuzz" ? "1px solid #25a844" : "1px solid #dee2e6",
        }}
      >
        <strong>Output Result: </strong>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default SyntaxConditionals;
