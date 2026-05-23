import { useState, useEffect } from "react";
import type { Skill } from "../types/skill";

// A unique text key used to earmark our saved folder inside the browser
const LOCAL_STORAGE_KEY = "sandbox_master_skills_track";

export function useSkills() {
  // 1. INITIALIZATION: Try to load saved items from disk first, otherwise fall back to defaults
  const [skills, setSkills] = useState<Skill[]>(() => {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);

    if (savedData) {
      // Convert the saved raw text string back into a live JavaScript array
      return JSON.parse(savedData);
    }

    // Fallback default starter data if no save file exists yet
    return [
      { id: 1, name: "JavaScript Engine", isAdvanced: false },
      { id: 2, name: "TypeScript Typings", isAdvanced: true },
      { id: 3, name: "React Global Context", isAdvanced: true },
    ];
  });

  // 2. BACKGROUND SYNC ENGINE: Automatically save to disk every time the array updates
  useEffect(() => {
    // Convert our live array into a plain text string so the browser can save it
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(skills));
  }, [skills]); // Watches the 'skills' array state for ANY changes!

  // Action Methods remain identical and protected
  function handleAddSkill(name: string) {
    if (!name.trim()) return;
    setSkills((prev) => [...prev, { id: Date.now(), name, isAdvanced: false }]);
  }

  function handleToggleAdvanced(skillId: number) {
    setSkills((prev) => 
      prev.map(s => s.id === skillId ? { ...s, isAdvanced: !s.isAdvanced } : s));
  }

  function handleDeleteSkill(skillId: number) {
    setSkills(prev =>
      prev.map(s => s.id === skillId ? { ...s, isDeleted: true } : s)
    );
  }

  function handleHardDeleteSkill(skillId: number) {
    setSkills((prev) => prev.filter((s) => s.id !== skillId));
  }

  return {
    skills,
    handleAddSkill,
    handleToggleAdvanced,
    handleDeleteSkill,
    handleHardDeleteSkill,
  };
}
