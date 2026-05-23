import type { Skill } from "../../types/skill";
import { SkillBadge } from "./RC1_JSXBigList"; // Reusing our badge named export

// ============================================================================
// 1. CHILD COMPONENT A: Layout Card Wrapper (Composition via children)
// ============================================================================
interface CardWrapperProps {
  title: string;
  borderColor?: string; // Optional custom border hex color
  children: React.ReactNode; // 💡 React.ReactNode allows strings, HTML element arrays, or components
}

function CardWrapper({
  title,
  borderColor = "#4c566a",
  children,
}: CardWrapperProps) {
  return (
    <div
      style={{
        background: "#2e3440",
        padding: "20px",
        borderRadius: "6px",
        borderTop: `4px solid ${borderColor}`,
        marginBottom: "20px",
      }}
    >
      <h4 style={{ margin: "0 0 15px 0", color: "#88c0d0" }}>{title}</h4>
      {/* 💡 This renders whatever markup or tags are wrapped inside <CardWrapper> */}
      {children}
    </div>
  );
}

// ============================================================================
// 2. CHILD COMPONENT B: Interactive Skill Action Row
// ============================================================================
interface SkillActionRowProps {
  skill: Skill;
  // 💡 Explicit function signatures: Takes an ID number argument, returns absolutely nothing (void)
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  buttonTheme?: string;
}

function SkillActionRow({ skill, onToggle, onDelete, buttonTheme = "#fff" }: SkillActionRowProps) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#434c5e",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "4px",
      }}
    >
      <span style={{ color: "#a3be8c" }}>
        {skill.name} <SkillBadge isAdvanced={skill.isAdvanced} />
      </span>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() => onToggle(skill.id)}
          style={{
            padding: "5px 10px",
            background: buttonTheme,
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Toggle Level
        </button>
        <button
          onClick={() => onDelete(skill.id)}
          style={{
            padding: "5px 10px",
            background: "#bf616a",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          ❌ Delete
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 3. PRIMARY PARENT COMPONENT PAGE
// ============================================================================
export default function RC4_CustomProps() {
  // Simple mock functions just to satisfy our child props signatures for this lesson
  const handleToggle = (id: number) =>
    alert(`Parent intercepted toggle request for ID: ${id}`);
  const handleDelete = (id: number) =>
    alert(`Parent intercepted delete request for ID: ${id}`);

  const singleSkill: Skill = {
    id: 401,
    name: "GraphQL Architecture",
    isAdvanced: true,
  };

  return (
    <div
      style={{
        background: "#3b4252",
        padding: "20px",
        borderRadius: "6px",
        color: "#fff",
      }}
    >
      <h3>📘 Module 4: Typed Custom Props & Component Composition</h3>
      <p>
        This chapter demonstrates how data fragments and interaction triggers
        pass cleanly across parent-child view tree boundaries.
      </p>

      {/* Composition Example 1: Passing text strings and basic element blocks */}
      <CardWrapper title="System Documentation Block" borderColor="#81a1c1">
        <p style={{ margin: 0, fontSize: "14px", color: "#d8dee9" }}>
          This paragraph tag acts as the inner <code>children</code> payload.
          The parent card style wraps around it seamlessly.
        </p>
      </CardWrapper>

      {/* Composition Example 2: Nesting our specialized sub-component rows inside a custom container */}
      <CardWrapper title="Course Metrics Dashboard" borderColor="#a3be8c">
        <p style={{ fontSize: "13px", color: "#ebcb8b", marginTop: 0 }}>
          Active Skills Feed Engine:
        </p>

        {/* Passing props safely into our child component */}
        <SkillActionRow
          skill={singleSkill}
          onToggle={handleToggle}
          onDelete={handleDelete}
          buttonTheme="#148010"
        />
      </CardWrapper>
    </div>
  );
}
