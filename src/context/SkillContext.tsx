import { createContext, useContext, type ReactNode } from "react";
import type { Skill } from "../types/skill";
import { useSkills } from "../hooks/useSkills";

// 1. Define what data shapes and methods the context engine will broadcast globally
interface SkillContextType {
  skills: Skill[];
  handleAddSkill: (name: string, isAdvanced: boolean) => void;
  handleHardDeleteSkill: (id: number) => void;
  handleToggleAdvanced: (id: number) => void;
  handleDeleteSkill: (id: number) => void;
}

// 2. Initialize the raw context space (set to undefined initially for strict TS safety check)
const SkillContext = createContext<SkillContextType | undefined>(undefined);

// 3. Create the Provider Wrapper Component
export function SkillProvider({ children }: { children: ReactNode }) {
  const { skills, handleAddSkill, handleHardDeleteSkill, handleToggleAdvanced, handleDeleteSkill } = useSkills();

  return (
    // 💡 The 'value' prop contains the actual live state broadcasted down the tree
    <SkillContext.Provider value={{ skills, handleAddSkill, handleHardDeleteSkill, handleToggleAdvanced, handleDeleteSkill }}>
      {children}
    </SkillContext.Provider>
  );
}

// 4. Create a Clean Custom Consumer Hook to use throughout our platform pages
export function useGlobalSkills() {
  const context = useContext(SkillContext);
  
  // Strict TypeScript guard boundary check
  if (context === undefined) {
    throw new Error("useGlobalSkills must be consumed strictly inside a <SkillProvider /> wrapper block");
  }
  
  return context;
}

// Challenge, make chapter 9.2 to read from the global list
