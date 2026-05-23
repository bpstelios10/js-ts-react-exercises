import { useState } from "react";
import { useGlobalSkills } from "../../context/SkillContext"; // 💡 Import the consumer hook
import { SkillBadge, SkillSoftDeletedBadge } from "./RC1_JSXBigList"; // Reusing our named export badge

export default function RC6_ContextAPI() {
  // 🚀 Look how simple the view component is! No local states or data replication pipelines.
  const {
    skills,
    handleAddSkill,
    handleHardDeleteSkill,
    handleToggleAdvanced,
  } = useGlobalSkills();
  const [inputText, setInputText] = useState("");

  return (
    <div
      style={{
        background: "#3b4252",
        padding: "20px",
        borderRadius: "6px",
        color: "#fff",
      }}
    >
      <h3>🧬 Module 6: Context API & Global Data Infrastructure</h3>
      <p>
        This page reads and mutates state globally without relying on prop
        drilling boundaries.
      </p>

      {/* Input Control Interface */}
      <div style={{ display: "flex", gap: "10px", margin: "20px 0" }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Add a global ecosystem item..."
          style={{
            padding: "8px",
            flex: 1,
            borderRadius: "4px",
            border: "none",
            background: "#2e3440",
            color: "#fff",
          }}
        />
        <button
          onClick={() => {
            handleAddSkill(inputText, false);
            setInputText("");
          }}
          style={{
            padding: "8px 16px",
            background: "#a3be8c",
            border: "none",
            borderRadius: "4px",
            fontWeight: "bold",
            cursor: "pointer",
            color: "#2e3440",
          }}
        >
          Add Globally
        </button>
      </div>

      {/* Global List Elements */}
      <div
        style={{ background: "#2e3440", padding: "15px", borderRadius: "4px" }}
      >
        <ul style={{ paddingLeft: "0", listStyleType: "none", margin: 0 }}>
          {skills.map((skill) => (
            <li
              key={skill.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#434c5e",
                padding: "10px 15px",
                marginBottom: "10px",
                borderRadius: "4px",
              }}
            >
              {/* LEFT SIDE TEXT CONTAINER */}
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <strong style={{ color: "#a3be8c", fontSize: "15px" }}>
                  {skill.name}
                </strong>

                {/* Badges inherit center layout axis instantly */}
                <SkillBadge isAdvanced={skill.isAdvanced} />
                <SkillSoftDeletedBadge isDeleted={skill.isDeleted} />
              </div>

              {/* RIGHT SIDE ACTIONS CONTAINER */}
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <button
                  onClick={() => handleToggleAdvanced(skill.id)}
                  style={{
                    padding: "5px 10px",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Toggle
                </button>
                <button
                  onClick={() => handleHardDeleteSkill(skill.id)}
                  style={{
                    padding: "5px 10px",
                    background: "#bf616a",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  HARD Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
