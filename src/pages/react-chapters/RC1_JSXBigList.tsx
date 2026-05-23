import { useSkills } from "../../hooks/useSkills";

export function SkillBadge({ isAdvanced }: { isAdvanced: boolean }) {
  if (!isAdvanced) return null; // Returns nothing, keeping the DOM clean
  return (
    <span style={{ color: "#ff9800", fontWeight: "bold" }}>
      {" "}🔥 (Advanced)
    </span>
  );
}

export function SkillSoftDeletedBadge({ isDeleted }: { isDeleted?: boolean }) {
  if (!isDeleted) return null; // Returns nothing, keeping the DOM clean
  return (
    <span style={{ color: "#00e5ff", fontWeight: "bold" }}>
      {" "}Soft Deleted
    </span>
  );
}

export default function RC1_JSXBigList() {
  // Pull our list directly out of the shared hook system
  const { skills } = useSkills();

  return (
    <ul>
      {skills.map((skill) => (
        <li key={skill.id} style={{ marginBottom: "8px", color: "#1da445" }}>
          Skill {skill.name} with id {skill.id}
          {/* 💡 The badge component is right here in the same file! */}
          <SkillBadge isAdvanced={skill.isAdvanced} />
          Active: {!skill.isDeleted}
        </li>
      ))}
    </ul>
  );
}
