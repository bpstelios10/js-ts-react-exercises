import { useState } from "react";
import { SkillProvider } from "../context/SkillContext";

import RC1_JSXBasics from "./react-chapters/RC1_JSXBasics";
import RC2_UseState from "./react-chapters/RC2_UseState";
import RC3_UseEffect from "./react-chapters/RC3_UseEffect";
import RC4_CustomProps from "./react-chapters/RC4_CustomProps";
import RC5_UseReducer from "./react-chapters/RC5_UseReducer";
import RC6_ContextAPI from "./react-chapters/RC6_ContextAPI";
import RC7_CustomHooks from "./react-chapters/RC7_CustomHooks"

type SubChapter = "hub" | "rc1" | "rc2" | "rc3" | "rc4" | "rc5" | "rc6" | "rc7" | "rc8";

export default function ReactTypeScriptPatterns() {
  const [activeModule, setActiveModule] = useState<SubChapter>("hub");

  // Helper function to render a dashboard card
  const renderCard = (id: SubChapter, title: string, desc: string) => (
    <div 
      onClick={() => setActiveModule(id)} 
      style={{ background: "#3b4252", padding: "20px", borderRadius: "6px", cursor: "pointer", border: "1px solid #434c5e", transition: "0.2s" }}
    >
      <h4 style={{ margin: "0 0 8px 0", color: "#88c0d0" }}>{title}</h4>
      <p style={{ fontSize: "13px", color: "#d8dee9", margin: 0 }}>{desc}</p>
    </div>
  );

  return (
    <SkillProvider> {/* 🔌 Wrap the entire root core engine layout */}
      <div style={{ color: "#fff", background: "#2e3440", padding: "30px", borderRadius: "8px", minHeight: "80vh" }}>
        
        {/* Top Navigation Bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px", borderBottom: "2px solid #4c566a", paddingBottom: "15px" }}>
          <div>
            <h2 style={{ margin: 0, color: "#88c0d0" }}>⚛️ React Engine Syllabus Hub</h2>
            <p style={{ margin: "5px 0 0 0", color: "#d8dee9", fontSize: "14px" }}>Click any sub-module below to dive into code theory and exercises.</p>
          </div>
          {activeModule !== "hub" && (
            <button onClick={() => setActiveModule("hub")} style={{ padding: "8px 14px", background: "#434c5e", color: "#eceff4", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}>
              ⬅️ Return to Hub
            </button>
          )}
        </div>

        {/* Render Active View Router */}
        {activeModule === "hub" && (
          <>
            <h3 style={{ color: "#a3be8c", marginBottom: "15px" }}>🟢 Section I: React Essentials</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px", marginBottom: "35px" }}>
              {renderCard("rc1", "RC 1: JSX & Expressions", "Brackets, lists parsing, and rendering conditions.")}
              {renderCard("rc2", "RC 2: Local Component State", "Tracking data updates inside the UI engine via useState.")}
              {renderCard("rc3", "RC 3: Lifecycle & Side Effects", "Data syncing, API calls, and timers with useEffect.")}
            </div>

            <h3 style={{ color: "#81a1c1", marginBottom: "15px" }}>🔵 Section II: Advanced Architecture & Type Safety</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
              {renderCard("rc4", "RC 4: Typed Custom Props", "Validating arguments, unions, and compound children shapes.")}
              {renderCard("rc5", "RC 5: Discriminated Reducers", "Managing complex operations safely via useReducer.")}
              {renderCard("rc6", "RC 6: Context API State", "Eliminating prop drilling by using type-safe global hooks.")}
              {renderCard("rc7", "RC 7: Custom Hook Engines", "Isolating logic workflows into independent, reusable methods.")}
              {renderCard("rc8", "RC 8: Forms & Zod Validation", "Catching schema definition errors before database submittal.")}
            </div>
          </>
        )}

        {/* Sub-page Renders */}
        {activeModule === "rc1" && <RC1_JSXBasics />}
        {activeModule === "rc2" && <RC2_UseState />}
        {activeModule === "rc3" && <RC3_UseEffect />}
        {activeModule === "rc4" && <RC4_CustomProps />}
        {activeModule === "rc5" && <RC5_UseReducer />}
        {activeModule === "rc6" && <RC6_ContextAPI />}
        {activeModule === "rc7" && <RC7_CustomHooks />}
        
        {/* Fallback for unfinished boilerplate views */}
        {["rc8"].includes(activeModule) && (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <h3>🚧 Sub-Module Construction Zone</h3>
            <p>We will write this dedicated layout component page next!</p>
          </div>
        )}
      </div>
    </SkillProvider>
  );
}
