import { useReducer } from "react";

type Action = { type: "UP" } | { type: "DOWN" } | { type: "RESET" };
const reducer = (state: number, action: Action): number => {
  switch (action.type) {
    case "UP": return state + 1;
    case "DOWN": return state - 1;
    case "RESET": return 0;
    default: return state;
  }
};

export default function RC5_UseReducer() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div style={{ background: "#3b4252", padding: "20px", borderRadius: "6px" }}>
      <h3>🔮 Module 5: Discriminated Actions (useReducer)</h3>
      <p>Reducers enforce structural mutations via rigid control vectors, making state predictable.</p>
      
      <div style={{ background: "#2e3440", padding: "15px", borderRadius: "4px", marginTop: "15px" }}>
        <p>Reducer Account Track: <strong>{count}</strong></p>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={() => dispatch({ type: "UP" })} style={{ padding: "6px 12px" }}>Increment</button>
          <button onClick={() => dispatch({ type: "DOWN" })} style={{ padding: "6px 12px" }}>Decrement</button>
          <button onClick={() => dispatch({ type: "RESET" })} style={{ padding: "6px 12px", background: "#bf616a" }}>Reset</button>
        </div>
      </div>
    </div>
  );
}
