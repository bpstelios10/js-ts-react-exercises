export default function RC1_JSXBasics() {
  const frameworks = ["React", "TypeScript", "Vite Engine"];

  return (
    <div style={{ background: "#3b4252", padding: "20px", borderRadius: "6px" }}>
      <h3>📘 Module 1: JSX Elements & Mapping Expressions</h3>
      <p>JSX treats HTML structures as first-class evaluation variables inside JavaScript engines.</p>
      
      <div style={{ background: "#2e3440", padding: "15px", borderRadius: "4px", marginTop: "15px" }}>
        <strong>Mapping Array Elements Safely:</strong>
        <ul>
          {frameworks.map((item, index) => (
            <li key={index} style={{ color: "#88c0d0" }}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
