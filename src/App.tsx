import { useState } from "react";
import "./App.css";
import reactLogo from "./assets/react.svg";
// import { SkillProvider } from "./context/SkillContext";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import SyntaxConditionals from "./pages/1_SyntaxConditionals";
import VariablesScope from "./pages/2_VariablesScope";
import ObjectsDestructuring from "./pages/3_ObjectsDestructuring";
import ArrayMethods from "./pages/4_ArrayMethods";
import FunctionsContext from "./pages/5_FunctionsContext";
import AsyncOperations from "./pages/6_AsyncOperations";
import TypeScriptBasics from "./pages/7_TypeScriptBasics";
import TypeScriptAdvanced from "./pages/8_TypeScriptAdvanced";
import ReactTypeScriptPatterns from "./pages/9_ReactTSPatterns";

export default function App() {
  const [count, setCount] = useState<number>(0);

  return (
    <>
      <section id="center">
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <img src={reactLogo} className="framework" alt="React logo" style={{ height: "60px" }} />
          <h1>Fullstack Master Sandbox</h1>
          <div style={{ background: "#2e3440", padding: "10px", borderRadius: "6px", display: "inline-block", color: "#fff", marginBottom: "15px" }}>
            <span>Global Counter Sandbox: <strong>{count}</strong></span>
            <button
              type="button"
              className="counter"
              onClick={() => setCount((c) => c + 1)}
              style={{ marginLeft: "15px", padding: "4px 8px", cursor: "pointer" }}
            >
              Increment
            </button>
          </div>
        </div>

        {/* We could add here the context, to be shared around the whole app. but for performance improvement, lets do it on chap 9 only */}
        {/* <SkillProvider> 🔌 Wrap the entire root core engine layout */}
          <BrowserRouter>
            <div style={{ display: "flex", fontFamily: "sans-serif", minHeight: "100vh", margin: 0 }}>
              
              {/* Left Sidebar Navigation */}
              <nav
                style={{
                  width: "280px",
                  background: "#1e1e24",
                  color: "#fff",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <h3 style={{ margin: "0 0 5px 0", color: "#61dafb" }}>⚡ JS / TS Foundation</h3>
                <Link to="/syntax" style={{ color: "#aaa", textDecoration: "none" }}>1. Syntax & Conditionals</Link>
                <Link to="/variables" style={{ color: "#aaa", textDecoration: "none" }}>2. Variables & Scope</Link>
                <Link to="/objects" style={{ color: "#aaa", textDecoration: "none" }}>3. Objects & Destructuring</Link>
                <Link to="/arrays" style={{ color: "#aaa", textDecoration: "none" }}>4. Array Methods</Link>
                <Link to="/functions" style={{ color: "#aaa", textDecoration: "none" }}>5. Functions & Context</Link>
                <Link to="/async" style={{ color: "#aaa", textDecoration: "none" }}>6. Async Operations</Link>
                <Link to="/ts-basics" style={{ color: "#aaa", textDecoration: "none" }}>7. TypeScript Basics</Link>
                <Link to="/ts-advanced" style={{ color: "#aaa", textDecoration: "none" }}>8. TypeScript Advanced</Link>
                
                <hr style={{ width: "100%", borderColor: "#333", margin: "10px 0" }} />
                
                <h3 style={{ margin: "0 0 5px 0", color: "#a3be8c" }}>⚛️ React Master Track</h3>
                <Link to="/" style={{ color: "#fff", fontWeight: "bold", textDecoration: "none" }}>🚀 React Course Home Hub</Link>
              </nav>

              {/* Main Content Area */}
              <main style={{ flex: 1, padding: "40px", background: "#f8f9fa", color: "#2e3440" }}>
                <Routes>
                  {/* Chapter 9 is now set explicitly as our Root Landing page */}
                  <Route path="/" element={<ReactTypeScriptPatterns />} />
                  <Route path="/syntax" element={<SyntaxConditionals />} />
                  <Route path="/variables" element={<VariablesScope />} />
                  <Route path="/objects" element={<ObjectsDestructuring />} />
                  <Route path="/arrays" element={<ArrayMethods />} />
                  <Route path="/functions" element={<FunctionsContext />} />
                  <Route path="/async" element={<AsyncOperations />} />
                  <Route path="/ts-basics" element={<TypeScriptBasics />} />
                  <Route path="/ts-advanced" element={<TypeScriptAdvanced />} />
                </Routes>
              </main>
            </div>
          </BrowserRouter>
        {/* </SkillProvider> */}
      </section>
    </>
  );
}
