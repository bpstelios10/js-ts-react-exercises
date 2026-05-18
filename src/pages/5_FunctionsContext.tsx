import { useState } from "react";

const FunctionsContext = () => {
  // 0. CLOSURES. a function that returns a customized function. for memory retention.
  // we return a method (eg setMessage) so that we keep the value alive
  // This is the trick in React to keep the state using useState
  const [message, setMessage] = useState(
    "Click a button to trigger the callback.",
  );

  // 1. A Higher-Order Function: It accepts another function as an argument (a callback)
  // This is exactly how JavaScript handles events or asynchronous tasks.
  const executeRunner = (callbackFunction: () => void) => {
    callbackFunction();
  };

  // 2. CHALLENGE FUNCTIONS
  // Write an arrow function named 'handleAlert' that updates the 'message' state
  // to say "Callback executed successfully! 🚀"
  const handleAlert = () => {
    setMessage("Callback executed successfully! 🚀");
  };

  // 3. DEFAULT PARAM VALUES
  const greetUser = (name = "Guest") => `Hello, ${name}`;
  console.log(greetUser()); // "Hello, Guest"

  // 4. PUTTING ALL TOGETHER
  const [logMessages, setLogMessages] = useState<string[]>([]);

  // closure
  const createLogger = (senderName = "System") => {
    // This inner function creates a closure, locking in the 'senderName' variable
    return (messageText: string) => {
      const timestamp = new Date().toLocaleTimeString();
      return `[${timestamp}] ${senderName}: ${messageText}`;
    };
  };

  // We initialize two independent logger instances with their own locked-in memory scopes
  const adminLogger = createLogger("AdminPortal");
  const guestLogger = createLogger(); // Falls back to default parameter "System"

  const runLogTest = () => {
    const outputs = [
      adminLogger("Database connection initialized."),
      guestLogger("Anonymous user viewed the homepage."),
      adminLogger("Security configuration updated."),
    ];
    setLogMessages(outputs);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>λ 5. Functions & Context</h2>
      <p>
        Functions in JS can be passed around as parameters, just like objects.
      </p>

      <div
        style={{
          padding: "15px",
          background: "#e9ecef",
          borderRadius: "4px",
          marginBottom: "20px",
        }}
      >
        <strong>Status:</strong> {message}
      </div>

      {/* 3. Pass your handleAlert function as a reference into executeRunner */}
      <button
        onClick={() => executeRunner(handleAlert)}
        // onClick={handleAlert}
        style={{ padding: "10px 15px", fontSize: "16px", cursor: "pointer" }}
      >
        Trigger Callback Function
      </button>

      <hr/>

      <button onClick={runLogTest} style={{ padding: '8px 12px', marginBottom: '20px' }}>
        Generate Logs via Closures
      </button>

      <div style={{ background: '#212529', color: '#f8f9fa', padding: '15px', borderRadius: '4px', fontFamily: 'monospace' }}>
        <h4>Terminal Log Streams:</h4>
        {logMessages.length === 0 ? <p style={{ color: '#6c757d' }}>No logs yet.</p> : null}
        {logMessages.map((msg, idx) => (
          <p key={idx} style={{ margin: '4px 0' }}>{msg}</p>
        ))}
      </div>
    </div>
  );
};

export default FunctionsContext;
