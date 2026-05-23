import { useState } from "react";

export default function VariablesScope() {
  const [loopOutput, setLoopOutput] = useState<string[]>([]);
  const [freezeError, setFreezeError] = useState<string>("");

  // 1. Traditional For-Loop & Switch Case Execution
  const runLoopAndSwitch = () => {
    const tempArray: string[] = [];

    // Standard JavaScript for-loop 
    for (var i = 1; i <= 3; i++) {
      let trafficLightColor: string;

      // Standard Switch Case 
      switch (i) {
        case 1:
          trafficLightColor = "Red";
          break;
        case 2:
          trafficLightColor = "Yellow";
          break;
        case 3:
          trafficLightColor = "Green";
          break;
        default:
          trafficLightColor = "Unknown";
      }

      tempArray.push(`Step ${i}: Light is ${trafficLightColor}`);
    }

    setLoopOutput(tempArray);
  };

  // 2. The Scope Experiment 
  const runScopeExperiment = () => {
    console.clear();
    console.log("--- Starting Experiment ---");

    // CHALLENGE: Run this, then change 'let' to 'var' and see what breaks!
    for (let i = 1; i <= 3; i++) {
      setTimeout(() => {
        console.log(`Let index value: ${i}`);
      }, i * 1000);
    }
  };

  // 💡 NEW METHOD: Intercepts and displays the Object.freeze() strict crash parameters safely
  const runFreezeExperiment = () => {
    setFreezeError("");
    const user = { name: "John", age: 30 };
    Object.freeze(user);

    try {
      // Vite strict mode catches this mutation block violation instantly!
      user.age = 31; 
    } catch (error) {
      if (error instanceof TypeError) {
        setFreezeError(`💥 Strict Mode Blocked Action: ${error.message}`);
      }
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔄 2. Loops, Switch, & Variable Scope</h2>

      {/* Section 1: Loops and Switch */}
      <div style={{ marginBottom: "30px" }}>
        <h3>Standard Loop & Switch Case</h3>
        <button
          onClick={runLoopAndSwitch}
          style={{ padding: "8px 12px", marginRight: "10px", cursor: "pointer" }}
        >
          Run Loop & Switch
        </button>
        <ul>
          {loopOutput.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <hr />

      {/* Section 2: Object Freeze Validation */}
      <div style={{ margin: "30px 0" }}>
        <h3>Object Mutability Freeze Test</h3>
        <p style={{ fontSize: "14px", color: "#666" }}>Click below to test if Vite intercepts modifications to frozen objects:</p>
        <button
          onClick={runFreezeExperiment}
          style={{ padding: "8px 12px", background: "#bf616a", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          Test Object.freeze() Mutation
        </button>
        {freezeError && (
          <div style={{ marginTop: "15px", padding: "10px", background: "#f8d7da", color: "#721c24", borderRadius: "4px", fontFamily: "monospace", fontSize: "13px" }}>
            {freezeError}
          </div>
        )}
      </div>

      <hr />

      {/* Section 3: Scope Trap */}
      <div style={{ marginTop: "20px" }}>
        <h3>The Variable Scope Trap (Console Demo)</h3>
        <p>1. Open your browser inspector/console (F12).</p>
        <p>2. Click the button below to see the 1, 2, 3 sequence.</p>
        <p>
          3. Go to the code, change <code>let i = 1</code> to{" "}
          <code>var i = 1</code>, and click it again.
        </p>

        <button
          onClick={runScopeExperiment}
          style={{
            padding: "8px 12px",
            background: "#e0a800",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Test Block Scope vs Hoisting
        </button>
      </div>
    </div>
  );
}
