export default function RC1_JSXBasics() {
  // 1. Defining standard local variables
  const studentName = "Alex";
  const currentModule = 1;
  const isCompleted = false;

  // 2. Mock list data (React relies heavily on array mapping)
  const learningObjectives = [
    "Understand the Virtual DOM mapping rules",
    "Inject variables using curly braces",
    "Render list item strings using unique keys",
  ];

  // Exercise Step 1. create a list of objects called skills, with id number, name string and isAdvanced boolean.
  const skills = [
    { id: 1, name: "JavaScript", isAdvanced: false },
    { id: 2, name: "TypeScript", isAdvanced: true },
    { id: 3, name: "React", isAdvanced: true },
  ];

  return (
    <div
      style={{
        background: "#3b4252",
        padding: "25px",
        borderRadius: "6px",
        color: "#fff",
      }}
    >
      <h3>📘 React Module 1: JSX Basics</h3>

      {/* Example A: Injecting plain primitive strings or numbers */}
      <p>
        Welcome back, <strong>{studentName}</strong>! You are viewing
        sub-chapter {currentModule}.
      </p>

      {/* Example B: Inline conditional evaluation using ternary operators */}
      <div
        style={{
          padding: "10px",
          borderRadius: "4px",
          background: isCompleted ? "#a3be8c" : "#bf616a",
        }}
      >
        Status:{" "}
        {isCompleted ? "🎉 Chapter Mastered!" : "⏳ Under Active Review"}
      </div>

      {/* Example C: Dynamic List Rendering using .map() */}
      <div style={{ marginTop: "20px" }}>
        <h4>Today's Learning Objectives:</h4>
        <ul style={{ paddingLeft: "20px" }}>
          {learningObjectives.map((objective, index) => (
            // Crucial: React demands a unique 'key' prop on elements inside loops
            <li key={index} style={{ marginBottom: "8px", color: "#88c0d0" }}>
              {objective}
            </li>
          ))}
        </ul>

        <h4>Exercise Step 2: Render the skills list</h4>
        <ul style={{ paddingLeft: "20px" }}>
          {skills.map((skill) => (
            <li
              key={skill.id}
              style={{ marginBottom: "8px", color: "#1da445" }}
            >
              Skill {skill.name} with id {skill.id}{" "}
              {skill.isAdvanced && " 🔥 (Advanced)"}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
