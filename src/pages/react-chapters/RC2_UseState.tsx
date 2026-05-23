import { useGlobalSkills } from "../../context/SkillContext"; // 💡 Import the consumer hook
import { SkillBadge } from "./RC1_JSXBigList";

export default function RC2_UseState() {
  // One clean invocation pulls everything out!
  const { skills, handleToggleAdvanced, handleDeleteSkill } = useGlobalSkills();

  return (
    <div
      style={{ background: "#3b4252", padding: "20px", borderRadius: "6px" }}
    >
      <h3>📘 Module 2: Interactive State States (useState)</h3>
      <p>
        Click on any skill button below to toggle its status dynamically at
        runtime.
      </p>

      <div
        style={{
          background: "#2e3440",
          padding: "15px",
          borderRadius: "4px",
          marginTop: "15px",
        }}
      >
        <h4 style={{ color: "#88c0d0", marginTop: 0 }}>
          Interactive Skills Panel:
        </h4>

        <ul style={{ paddingLeft: "0", listStyleType: "none" }}>
          {skills
            .filter((s) => !s.isDeleted)
            .map((skill) => (
              <li
                key={skill.id}
                style={{
                  marginBottom: "10px",
                  padding: "10px",
                  background: "#434c5e",
                  borderRadius: "4px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                {/* Left side content */}
                <span style={{ color: "#a3be8c" }}>
                  {skill.name} (ID: {skill.id}){" "}
                  <SkillBadge isAdvanced={skill.isAdvanced} />
                </span>

                {/* Right side content */}
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => handleToggleAdvanced(skill.id)}
                    style={{
                      padding: "5px 10px",
                      background: skill.isAdvanced ? "#bf616a" : "#5e81ac",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    {skill.isAdvanced ? "Demote" : "Promote to Advanced"}
                  </button>
                  <button
                    style={{
                      padding: "5px 10px",
                      background: "#bf616a", // Matching the system danger palette
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                    onClick={() => handleDeleteSkill(skill.id)}
                  >
                    ❌ SOFT Delete
                  </button>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
