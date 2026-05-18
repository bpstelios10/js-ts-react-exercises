import { useState } from "react";
import { userService } from "../services/userService";
import type { UserResponse } from "../types/user";

const AsyncOperations = () => {
  // We explicitly tell TS this state is either null OR holds a UserResponse object
  const [userData, setUserData] = useState<UserResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // 🚀 The Async Function Challenge
  const fetchUser = async () => {
    setIsLoading(true);
    setErrorMessage("");
    setUserData(null);

    try {
      // Clean, single-line service invocation exactly like Java!
      const data = await userService.getProfileById(1);

      // 3. Save the successful data to state
      setUserData(data);
    } catch (error) {
      setErrorMessage("Failed to load data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>⏳ 6. Async Operations (Promises & Async/Await)</h2>
      <p>Click the button below to execute a real asynchronous API call:</p>

      <button
        onClick={fetchUser}
        disabled={isLoading}
        style={{
          padding: "10px 15px",
          fontSize: "16px",
          cursor: isLoading ? "not-allowed" : "pointer",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          marginBottom: "20px",
        }}
      >
        {isLoading ? "Fetching Data..." : "Fetch Live User Data"}
      </button>

      {/* Conditional Layouts based on network state */}
      {errorMessage && <div style={{ color: "red" }}>⚠️ {errorMessage}</div>}

      {userData && (
        <div
          style={{
            padding: "20px",
            background: "#d1ecf1",
            borderRadius: "4px",
            color: "#0c5460",
          }}
        >
          <h4>Data Successfully Pulled:</h4>
          <p>
            <strong>Name:</strong> {userData.name}
          </p>
          <p>
            <strong>Email:</strong> {userData.email}
          </p>
          <p>
            <strong>Company:</strong> {userData.company.name}
          </p>
        </div>
      )}
    </div>
  );
};

export default AsyncOperations;
