import { useState } from "react";
import "./App.css";
import reactLogo from "./assets/react.svg";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import SyntaxConditionals from "./pages/1_SyntaxConditionals";
import VariablesScope from './pages/2_VariablesScope';


// Fallback components for pages we haven't built yet
const Todo = ({ title }: { title: string }) => (
  <div style={{ padding: "20px" }}>
    <h2>{title}</h2>
    <p>Coming soon...</p>
  </div>
);

export default function App() {
  const [count, setCount] = useState<number>(0);
  // This tracks which page is currently active
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <>
      <section id="center">
        <div>
          <img src={reactLogo} className="framework" alt="React logo" />
        </div>

        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h1>React App Skeleton</h1>
          <p>The count is: {count}</p>
          <button
            type="button"
            className="counter"
            onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>
          {/* <button onClick={() => setCount(count + 1)}>
            Click Me!
          </button> */}
        </div>

        <BrowserRouter>
          <div
            style={{
              display: "flex",
              fontFamily: "sans-serif",
              minHeight: "100vh",
              margin: 0,
            }}
          >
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
              <h3 style={{ margin: "0 0 10px 0", color: "#61dafb" }}>
                ⚡ JS/TS Master Syllabus
              </h3>
              <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
                🏠 Home
              </Link>
              <hr style={{ width: "100%", borderColor: "#333" }} />

              <Link
                to="/syntax"
                style={{ color: "#fff", textDecoration: "none" }}
              >
                1. Syntax & Conditionals
              </Link>
              <Link
                to="/variables"
                style={{ color: "#aaa", textDecoration: "none" }}
              >
                2. Variables & Scope
              </Link>
              <Link
                to="/objects"
                style={{ color: "#aaa", textDecoration: "none" }}
              >
                3. Objects & Destructuring
              </Link>
              <Link
                to="/arrays"
                style={{ color: "#aaa", textDecoration: "none" }}
              >
                4. Array Methods (Streams)
              </Link>
              <Link
                to="/functions"
                style={{ color: "#aaa", textDecoration: "none" }}
              >
                5. Functions & Context
              </Link>
              <Link
                to="/async"
                style={{ color: "#aaa", textDecoration: "none" }}
              >
                6. Async Operations
              </Link>
              <Link
                to="/ts-basics"
                style={{ color: "#aaa", textDecoration: "none" }}
              >
                7. TypeScript Basics
              </Link>
              <Link
                to="/ts-advanced"
                style={{ color: "#aaa", textDecoration: "none" }}
              >
                8. TypeScript Advanced
              </Link>
              <Link
                to="/react-ts"
                style={{ color: "#aaa", textDecoration: "none" }}
              >
                9. React with TS Patterns
              </Link>
            </nav>

            {/* Main Content Area */}
            <main style={{ flex: 1, padding: "40px", background: "#f8f9fa" }}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <div>
                      <h2>Welcome to your Sandbox!</h2>
                      <p>
                        Click <strong>1. Syntax & Conditionals</strong> in the
                        sidebar to begin your first active challenge.
                      </p>
                    </div>
                  }
                />
                <Route path="/syntax" element={<SyntaxConditionals />} />
                <Route
                  path="/variables"
                  element={<VariablesScope />}
                />
                <Route
                  path="/objects"
                  element={<Todo title="3. Objects & Destructuring" />}
                />
                <Route
                  path="/arrays"
                  element={<Todo title="4. Array Methods" />}
                />
                <Route
                  path="/functions"
                  element={<Todo title="5. Functions & Context" />}
                />
                <Route
                  path="/async"
                  element={<Todo title="6. Async Operations" />}
                />
                <Route
                  path="/ts-basics"
                  element={<Todo title="7. TypeScript Basics" />}
                />
                <Route
                  path="/ts-advanced"
                  element={<Todo title="8. TypeScript Advanced" />}
                />
                <Route
                  path="/react-ts"
                  element={<Todo title="9. React with TS Patterns" />}
                />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </section>
    </>
  );
}
