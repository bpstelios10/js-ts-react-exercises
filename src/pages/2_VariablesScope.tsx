import { useState } from "react";

const VariablesScope = () => {
  const [loopOutput, setLoopOutput] = useState<string[]>([]);

  //test immutable objects:
  const user = { name: "John", age: 30 };
  Object.freeze(user);

  user.age = 31; // Silent failure in normal JS, or throws an error in "Strict Mode"

  // 1. Traditional For-Loop & Switch Case Execution
  const runLoopAndSwitch = () => {
    const tempArray: string[] = [];

    // Standard JavaScript for-loop (identical to Java)
    for (var i = 1; i <= 3; i++) {
      let trafficLightColor: string;

      // Standard Switch Case (identical to Java)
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

  // 2. The Scope Experiment (Open your Browser Console to see this!)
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

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔄 2. Loops, Switch, & Variable Scope</h2>

      {/* Section 1: Loops and Switch */}
      <div style={{ marginBottom: "30px" }}>
        <h3>Standard Loop & Switch Case</h3>
        <button
          onClick={runLoopAndSwitch}
          style={{ padding: "8px 12px", marginRight: "10px" }}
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

      {/* Section 2: Scope Trap */}
      <div style={{ marginTop: "20px" }}>
        <h3>The Variable Scope Trap (Console Demo)</h3>
        <p>NOTE: this wont work with vite, cause the compiler protects you..</p>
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
};

export default VariablesScope;
