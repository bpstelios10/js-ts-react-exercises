import { useState, useEffect } from "react";
import { useGlobalSkills } from "../../context/SkillContext"; // Using our shared scoped tracker!

export default function RC7_CustomHooks() {
  const { skills } = useGlobalSkills();
  const [rawDiskString, setRawDiskString] = useState<string>("");

  // Unique key matching our hook storage blueprint
  const STORAGE_KEY = "sandbox_master_skills_track";

  // Side-effect to poll and display what is actively written inside the browser's disk
  useEffect(() => {
    const updateDiskPreview = () => {
      const currentRawData = localStorage.getItem(STORAGE_KEY) || "[]";
      setRawDiskString(currentRawData);
    };

    // Run once on load
    updateDiskPreview();

    // Set up a brief interval to keep our raw viewer synced with clicks from other pages
    const interval = setInterval(updateDiskPreview, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ background: "#3b4252", padding: "20px", borderRadius: "6px", color: "#fff" }}>
      <h3>⚙️ Module 7: Custom Hook Lifecycle Engines</h3>
      <p>This page demonstrates how our custom hook abstracts complex state initialization, browser disk synchronization, and serialization routines.</p>

      {/* VIEW PANEL A: TYPE SAFE ARRAY TRACKER */}
      <div style={{ background: "#2e3440", padding: "15px", borderRadius: "4px", marginBottom: "20px" }}>
        <h4 style={{ color: "#88c0d0", marginTop: 0 }}>Memory Data State (RAM Array Structure)</h4>
        <p style={{ fontSize: "13px", color: "#d8dee9" }}>TypeScript views this as a managed, highly predictable array object reference:</p>
        <div style={{ background: "#434c5e", padding: "10px", borderRadius: "4px", fontFamily: "monospace", fontSize: "13px" }}>
          Active Memory Rows: {skills.length} Items Indexed (Soft Deleted ones Included!)
        </div>
      </div>

      {/* VIEW PANEL B: PERSISTENT STORAGE DISK TRACKER */}
      <div style={{ background: "#2e3440", padding: "15px", borderRadius: "4px" }}>
        <h4 style={{ color: "#ebcb8b", marginTop: 0 }}>🔒 Persistent Hard Drive State (LocalStorage String)</h4>
        <p style={{ fontSize: "13px", color: "#d8dee9" }}>
          The browser can only store plain text. Our hook handles serializing the live array down into an immutable text line that survives a browser refresh:
        </p>
        
        <div style={{ 
          background: "#1e1e24", 
          padding: "15px", 
          borderRadius: "4px", 
          fontFamily: "monospace", 
          fontSize: "12px", 
          color: "#a3be8c",
          wordBreak: "break-all",
          whiteSpace: "pre-wrap"
        }}>
          {rawDiskString}
        </div>
      </div>

      {/* COMPLETED EXPERIMENT SUMMARY */}
      <div style={{ marginTop: "20px", padding: "12px", background: "#4c566a", borderRadius: "4px", fontSize: "13px" }}>
        💡 <strong>Architectural Takeaway:</strong> Notice how clean this component is. The component focuses purely on rendering the UI. All complex side-effects, text string parsing, and disk synchronization logic are hidden inside the isolated <code>useSkills</code> hook!
      </div>
    </div>
  );
}
