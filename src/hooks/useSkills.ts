import { useState } from "react";
import { type Skill } from "../types/skill";

export function useSkills() {
  const [skills, setSkills] = useState<Skill[]>([
    { id: 1, name: "JavaScript", isAdvanced: false },
    { id: 2, name: "TypeScript", isAdvanced: true },
    { id: 3, name: "React", isAdvanced: true },
  ]);

  // 💡 NEW METHOD: Encapsulates the logic for creation safely
  function handleAddSkill(name: string, isAdvanced: boolean) {
    if (!name.trim()) return; // Guard clause against empty strings
    
    const newSkill: Skill = {
      id: Date.now(), // Generate a unique timestamp ID
      name: name,
      isAdvanced: isAdvanced,
    };

    setSkills((prev) => [...prev, newSkill]);
  }

  function handleHardDeleteSkill(skillId: number) {
    setSkills(prev => prev.filter(s => s.id !== skillId));
  }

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
    handleAddSkill,
    handleHardDeleteSkill
  };
}
