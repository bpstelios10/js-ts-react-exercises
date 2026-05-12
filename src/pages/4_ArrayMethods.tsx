const ArrayMethods = () => {
  const users = [
    { id: 1, name: "alice", isActive: true },
    { id: 2, name: "bob", isActive: false },
    { id: 3, name: "charlie", isActive: true },
  ];
  const payments = [
    { id: 1, amount: 10 },
    { id: 2, amount: 25 },
    { id: 3, amount: 15 },
  ];

  // 1. CHALLENGE: Chain .filter() and .map() together to create a
  // brand new array containing only the names of ACTIVE users in UPPERCASE.
  const usernames = users
    .filter((u) => u.isActive)
    .map((u) => u.name.toUpperCase());

  const totalAmount = payments.reduce(
    (accumulator, currentItem) => accumulator + currentItem.amount,
    0,
  );

  return (
    <>
      <div style={{ padding: "20px" }}>
        <h2>📊 4. Array Methods (Streams)</h2>
        <p>Render your active users array here:</p>
        <p>{usernames}</p>
        <p>{usernames.join(", ")}</p>

        <p>Or in a nicer way:</p>

        {/* Wrapping the collection inside an Unordered List tag */}
        <ul
          style={{
            background: "#e9ecef",
            padding: "20px 40px",
            borderRadius: "4px",
          }}
        >
          {/* 🚀 React Pattern: Mapping data strings into UI elements */}
          {usernames.map((name, index) => (
            // Critical React rule: Every list item needs a unique 'key' prop!
            <li
              key={index}
              style={{
                fontSize: "18px",
                fontWeight: "bold",
                color: "#28a745",
                marginBottom: "5px",
              }}
            >
              {name}
            </li>
          ))}
        </ul>
      </div>

      <hr />

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          background: "#fff3cd",
          borderRadius: "4px",
        }}
      >
        <h4>Financial Metrics (via Reduce):</h4>
        <p style={{ fontSize: "20px", fontWeight: "bold", color: "#856404" }}>
          Total Income: ${totalAmount}
        </p>
      </div>
    </>
  );
};

export default ArrayMethods;
