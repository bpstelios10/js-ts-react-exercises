import { useReducer, useState } from "react";
import type { Skill } from "../../types/skill";
import { SkillBadge } from "./RC1_JSXBigList"; // Reusing our shared badge named export

// ============================================================================
// 1. TYPESCRIPT DISCRIMINATED UNIONS FOR ACTIONS
// ============================================================================
type SkillAction =
  | { type: "ADD_SKILL"; payload: string }       // Requires a string payload
  | { type: "TOGGLE_SKILL"; payload: number }    // Requires the target skill ID number
  | { type: "HARD_DELETE_SKILL"; payload: number } // Requires the target skill ID number
  | { type: "RESET_FEED" }                       // Requires no payload at all
  | { type: "DEMOTE_ALL" };                      // demote all skills, no payload required

// ============================================================================
// 2. THE CENTRAL REDUCER ENGINE (Pure Function)
// ============================================================================
// A reducer takes the current state and an action, and MUST return a brand-new state array.
// TBH i dont like this. i prefer the useSkills hook ;)
function skillsReducer(state: Skill[], action: SkillAction): Skill[] {
  switch (action.type) {
    case "ADD_SKILL":
      if (!action.payload.trim()) return state;
      return [
        ...state,
        { id: Date.now(), name: action.payload, isAdvanced: false }
      ];

    case "TOGGLE_SKILL":
      return state.map((skill) =>
        skill.id === action.payload
          ? { ...skill, isAdvanced: !skill.isAdvanced }
          : skill
      );

    case "HARD_DELETE_SKILL":
      return state.filter((skill) => skill.id !== action.payload);

    case "RESET_FEED":
      return [
        { id: 1, name: "JavaScript Engine Core", isAdvanced: true },
        { id: 2, name: "TypeScript Type Guards", isAdvanced: false }
      ];

    case "DEMOTE_ALL":
      return state.map((skill) => ({ ...skill, isAdvanced: false }));

    default:
      // Exhaustive type checking backup for compiling safety
      return state;
  }
}

// ============================================================================
// 3. PRIMARY PAGE VIEW COMPONENT
// ============================================================================
export default function RC5_UseReducer() {
  const initialState: Skill[] = [
    { id: 1, name: "JavaScript Engine Core", isAdvanced: true },
    { id: 2, name: "TypeScript Type Guards", isAdvanced: false }
  ];

  // Initialize the hook with our reducer function and starting data array
  const [skills, dispatch] = useReducer(skillsReducer, initialState);
  const [inputText, setInputText] = useState("");

  return (
    <div style={{ background: "#3b4252", padding: "20px", borderRadius: "6px", color: "#fff" }}>
      <h3>🔮 Module 5: Discriminated Actions & Central Reducers</h3>
      <p>This layout uses a unified dispatch pipeline to run safe, structured data modifications.</p>

      {/* Control Actions Input Header Form */}
      <div style={{ display: "flex", gap: "10px", margin: "20px 0" }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a core technical skill..."
          style={{ padding: "8px", flex: 1, borderRadius: "4px", border: "none", background: "#2e3440", color: "#fff" }}
        />
        <button
          onClick={() => {
            dispatch({ type: "ADD_SKILL", payload: inputText });
            setInputText("");
          }}
          style={{ padding: "8px 16px", background: "#a3be8c", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer", color: "#2e3440" }}
        >
          Dispatch Add
        </button>
        <button
          onClick={() => dispatch({ type: "RESET_FEED" })}
          style={{ padding: "8px 16px", background: "#81a1c1", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer", color: "#fff" }}
        >
          Reset Engine
        </button>
      </div>

      {/* Rendered Skill Rows Output List */}
      <div style={{ background: "#2e3440", padding: "15px", borderRadius: "4px" }}>
        {skills.length === 0 ? (
          <p style={{ color: "#d8dee9", margin: 0, textAlign: "center" }}>No records present in the local reducer store.</p>
        ) : (
          <ul style={{ paddingLeft: "0", listStyleType: "none", margin: 0 }}>
            {skills.map((skill) => (
              <li
                key={skill.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "#434c5e",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "4px"
                }}
              >
                <span style={{ color: "#a3be8c" }}>
                  {skill.name} <SkillBadge isAdvanced={skill.isAdvanced} />
                </span>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => dispatch({ type: "TOGGLE_SKILL", payload: skill.id })}
                    style={{ padding: "5px 10px", background: "#5e81ac", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
                  >
                    Toggle Level
                  </button>
                  <button
                    onClick={() => dispatch({ type: "HARD_DELETE_SKILL", payload: skill.id })}
                    style={{ padding: "5px 10px", background: "#bf616a", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
                  >
                    ❌ Drop
                  </button>
                  <button
                    onClick={() => dispatch({ type: "DEMOTE_ALL" })}
                    style={{ padding: "8px 16px", background: "#d08770", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer", color: "#fff" }}
                  >
                    -- Demote All
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
