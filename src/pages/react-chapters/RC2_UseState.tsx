import { useState } from "react";

export default function RC2_UseState() {
  const [clickCount, setClickCount] = useState<number>(0);

  return (
    <div style={{ background: "#3b4252", padding: "20px", borderRadius: "6px" }}>
      <h3>📘 Module 2: State Controls (useState)</h3>
      <p>State acts as a component's memory. When state updates, React re-renders the component to show the new data.</p>
      
      <div style={{ background: "#2e3440", padding: "15px", borderRadius: "4px", marginTop: "15px" }}>
        <p>Local Counter State Value: <strong>{clickCount}</strong></p>
        <button 
          onClick={() => setClickCount(prev => prev + 1)}
          style={{ padding: "8px 16px", background: "#a3be8c", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}
        >
          Mutate View State
        </button>
      </div>
    </div>
  );
}
