interface Skill {
  id: number;
  name: string;
  isAdvanced: boolean;
}

export default function RC1_JSXBasics() {
  // 1. Defining the list with many fields on its own, so the Ul wont be so long
  const skills: Skill[] = [
    { id: 1, name: "JavaScript", isAdvanced: false },
    { id: 2, name: "TypeScript", isAdvanced: true },
    { id: 3, name: "React", isAdvanced: true },
  ];

  // Clean, dedicated tag helper
  function renderSkillBadge(isAdvanced: boolean) {
    if (!isAdvanced) return null; // Returns nothing, clean render
    return (
      <span style={{ color: "#ff9800", fontWeight: "bold" }}>
        {" 🔥 (Advanced)"}
      </span>
    );
  }

  return (
    <ul>
      {skills.map((skill) => (
        <li key={skill.id} style={{ marginBottom: "8px", color: "#1da445" }}>
          Skill {skill.name} with id {skill.id}
          {renderSkillBadge(skill.isAdvanced)}
        </li>
      ))}
    </ul>
  );
}
