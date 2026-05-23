import { useState, useEffect } from "react";
import type { Skill } from "../../types/skill";
import { SkillBadge } from "./RC1_JSXBigList";

export default function RC3_UseEffect() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [logTriggerCount, setLogTriggerCount] = useState<number>(0);
  // challenge count-down variable
  const [countDownSecs, setCountDownSecs] = useState<number>(10);

  // 🔌 EFFECT A: Fetch initial data from a mock API on component mount
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate a 1.5-second network database delay
    const timer = setTimeout(() => {
      const mockDatabaseData: Skill[] = [
        { id: 301, name: "Node.js Engine", isAdvanced: true },
        { id: 302, name: "REST API Design", isAdvanced: false },
        { id: 303, name: "Docker Containers", isAdvanced: false }
      ];
      
      setSkills(mockDatabaseData);
      setIsLoading(false);
    }, 1500);

    // return is optional. we use it for something to be executed when the page closes (unmounts)
    // Clean up function: prevents memory leaks if user navigates away mid-fetch
    return () => clearTimeout(timer);
  }, []); // 💡 Empty array means this runs ONLY once on startup

  // 🔌 EFFECT B: Run code conditionally when a specific state changes
  useEffect(() => {
    if (logTriggerCount === 0) return; // Skip initial mounting log
    console.log(`Side Effect Detected: The counter updated to ${logTriggerCount}`);
    
    // You could trigger an automated background database auto-save here!
  }, [logTriggerCount]); // 💡 Re-runs every time logTriggerCount updates

  // challenge: count-down effect: The Optimized, Production-Grade Countdown Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCountDownSecs((prev) => {
        // If we are at 1, the next tick is 0, so kill the clock engine right now
        if (prev <= 1) {
          clearInterval(interval);
        }
        return prev - 1; // Safely subtracts 1
      });
    }, 1000);

    // CLEANUP: If the user navigates away from Chapter 3, kill the timer instantly!
    return () => clearInterval(interval);
  }, []); // 💡 Empty array! The interval is created ONCE, not rewritten every second.



  return (
    <div style={{ background: "#3b4252", padding: "20px", borderRadius: "6px", color: "#fff" }}>
      <h3>📘 Module 3: Lifecycle & Side Effects (useEffect)</h3>
      <p>This page handles asynchronous data pipelines and reactive dependency triggers.</p>

      {/* Conditional UI View Switching based on loading status */}
      <div style={{ background: "#2e3440", padding: "15px", borderRadius: "4px", marginTop: "15px" }}>
        <h4 style={{ color: "#88c0d0", marginTop: 0 }}>Network Data Feed:</h4>

        {isLoading ? (
          <div style={{ color: "#ebcb8b", fontWeight: "bold", padding: "10px" }}>
            ⏳ Simulating API Server Request Fetch Connection...
          </div>
        ) : (
          <ul style={{ paddingLeft: "0", listStyleType: "none", margin: 0 }}>
            {skills.map(skill => (
              <li key={skill.id} style={{ background: "#434c5e", padding: "8px 12px", marginBottom: "8px", borderRadius: "4px" }}>
                Skill: <strong style={{ color: "#a3be8c" }}>{skill.name}</strong> 
                <SkillBadge isAdvanced={skill.isAdvanced} />
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Reactive Dependency Engine Test Box */}
      <div style={{ background: "#2e3440", padding: "15px", borderRadius: "4px", marginTop: "20px" }}>
        <h4>Dependency Monitor Tracking Sandbox</h4>
        <p style={{ fontSize: "14px", color: "#d8dee9" }}>
          Clicking the button below mutates state, forcing Effect B to catch the update and print a log directly into your browser developer console (F12).
        </p>
        <button 
          onClick={() => setLogTriggerCount(prev => prev + 1)}
          style={{ padding: "8px 14px", background: "#81a1c1", border: "none", color: "#fff", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}
        >
          Trigger Side Effect Count: {logTriggerCount}
        </button>
      </div>
      
      {/* Countdown Timer Display Box */}
      <div style={{ background: "#2e3440", padding: "15px", borderRadius: "4px", marginBottom: "20px" }}>
        <h4>⏳ Security Token Countdown</h4>
        <p style={{ fontSize: "24px", fontWeight: "bold", margin: "10px 0", color: countDownSecs > 3 ? "#a3be8c" : "#bf616a" }}>
          Time Remaining: {countDownSecs}s
        </p>
        {countDownSecs === 0 && (
          <span style={{ color: "#bf616a", fontWeight: "bold" }}>
            ⚠️ Token Expired! All background socket listeners stopped.
          </span>
        )}
      </div>
    </div>
  );
}
