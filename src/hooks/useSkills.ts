import { useState } from "react";
import { type Skill } from "../types/skill";

export function useSkills() {
  const [skills, setSkills] = useState<Skill[]>([
    { id: 1, name: "JavaScript", isAdvanced: false },
    { id: 2, name: "TypeScript", isAdvanced: true },
    { id: 3, name: "React", isAdvanced: true },
  ]);

  function handleToggleAdvanced(skillId: number) {
    setSkills((prev) =>
      prev.map((s) => (s.id === skillId ? { ...s, isAdvanced: !s.isAdvanced } : s))
    );
  }

  function handleDeleteSkill(skillId: number) {
    setSkills((prev) =>
      prev.map((s) => (s.id === skillId ? { ...s, isDeleted: true } : s))
    );
  }

  return {
    skills: skills.filter((s) => !s.isDeleted),
    handleToggleAdvanced,
    handleDeleteSkill,
  };
}
