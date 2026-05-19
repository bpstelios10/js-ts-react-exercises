import { useState } from "react";

// ============================================================================
// THEORY DEFINITIONS & BLUEPRINTS
// ============================================================================

// 1. Reusable Generic Interface for API Wrappers
interface ApiResponse<T> {
  data: T;
  status: "success" | "error";
  timestamp: string;
}

// 2. Concrete Data Models for our UI state
interface ProductItem {
  id: number;
  title: string;
  price: number;
}

interface OrderItem {
  id: string;
  totalAmount: number;
  itemsCount: number;
}

// 3. Generic Constraint Blueprint
interface Identifiable {
  id: string | number;
}

// 4. Base Type used for Utility Type Transformations
interface UserAccount {
  id: number;
  email: string;
  username: string;
  role: "admin" | "editor" | "subscriber";
  joinedAt: string;
}

// Utility Transformations
type OptionalUserFields = Partial<UserAccount>;
type PublicDashboardUser = Pick<UserAccount, "username" | "role">;
type CreationFormUser = Omit<UserAccount, "id" | "joinedAt">;

// 🚀 SOLUTION STEP 1: Define the base configuration structure
interface DbConfig {
  databaseUri: string;
  maxConnections: number;
  sslRequired: boolean;
}

// 🚀 SOLUTION STEP 2: Use Readonly<T> to make it entirely immutable
type SystemDatabaseConfig = Readonly<DbConfig>;

const TypeScriptAdvanced = () => {
  // State using complex wrapped Generic Types
  const [productResponse, setProductResponse] =
    useState<ApiResponse<ProductItem> | null>(null);
  const [orderResponse, setOrderResponse] =
    useState<ApiResponse<OrderItem> | null>(null);
  const [logMessage, setLogMessage] = useState<string>("");
  const [mutationError, setMutationError] = useState<string>("");

  // Sample data simulating data mutations via Utility types
  const fullProfile: UserAccount = {
    id: 101,
    email: "alex@example.com",
    username: "AlexCoder2026",
    role: "admin",
    joinedAt: "2026-05-22",
  };

  // Using transformed shapes safely
  const partialEdit: OptionalUserFields = { role: "editor" }; // All keys optional!
  const publicView: PublicDashboardUser = {
    username: fullProfile.username,
    role: fullProfile.role,
  }; // Only 2 keys allowed
  const formInput: CreationFormUser = {
    username: "new_user",
    email: "new@test.com",
    role: "subscriber",
  }; // No 'id' or 'joinedAt'

  // ============================================================================
  // GENERIC FUNCTIONS & METHODS
  // ============================================================================

  // Generic Mock Fetcher Function returning typed wrappers dynamically
  function simulateApiFetch<T>(payload: T): ApiResponse<T> {
    return {
      data: payload,
      status: "success",
      timestamp: new Date().toLocaleTimeString(),
    };
  }

  // Generic Function Constraint: Accept ANY item as long as it has an 'id'
  function enforceIdLog<T extends Identifiable>(entity: T): string {
    return `[LOG SYSTEM] Validated Entity ID format: ${entity.id} (Type: ${typeof entity.id})`;
  }

  // State Triggers
  const handleLoadProduct = () => {
    const mockProduct: ProductItem = {
      id: 45,
      title: "Mechanical Keyboard",
      price: 89.99,
    };
    setProductResponse(simulateApiFetch<ProductItem>(mockProduct));
  };

  const handleLoadOrder = () => {
    const mockOrder: OrderItem = {
      id: "ORD-9921A",
      totalAmount: 145.5,
      itemsCount: 3,
    };
    setOrderResponse(simulateApiFetch<OrderItem>(mockOrder));
  };

  // SOLUTION STEP 3: Attempting to mutate a Readonly type to verify immutability
  const handleTestMutation = () => {
    const activeConfig: SystemDatabaseConfig = {
      databaseUri: "mongodb://cluster0.x8z2a.mongodb.net/production",
      maxConnections: 20,
      sslRequired: true,
    };

    try {
      // 🛑 VISUAL STUDIO CODE / TYPESCRIPT COMPILER ERROR DESCRIPTION:
      // If you uncomment the line below, TypeScript will refuse to build your application:
      // "Cannot assign to 'databaseUri' because it is a read-only property.ts(2540)"

      // activeConfig.databaseUri = "mongodb://malicious-attacker-bypass-url";

      setMutationError(
        "❌ TypeScript Compiler Blocked This Action! You cannot mutate 'databaseUri' because it is marked Readonly.",
      );
    } catch (err) {
      setMutationError("Runtime Error occurred.");
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        color: "#fff",
        background: "#282c34",
        borderRadius: "8px",
      }}
    >
      <h2>🔮 8. TypeScript Advanced (Generics & Utility Types)</h2>
      <p>
        This chapter demonstrates code reusability using Generics, Constraints,
        and dynamic Utility Type transformations.
      </p>

      {/* SECTION 1 & 2: GENERICS DEMO */}
      <div
        style={{
          background: "#3a3f4d",
          padding: "15px",
          borderRadius: "4px",
          marginBottom: "20px",
        }}
      >
        <h4>1 & 2. Generic Fetch Engine Simulations</h4>
        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
          <button
            onClick={handleLoadProduct}
            style={{ padding: "8px 12px", cursor: "pointer" }}
          >
            Fetch Generic Product
          </button>
          <button
            onClick={handleLoadOrder}
            style={{ padding: "8px 12px", cursor: "pointer" }}
          >
            Fetch Generic Order
          </button>
        </div>

        {productResponse && (
          <div
            style={{
              background: "#d4edda",
              color: "#155724",
              padding: "10px",
              borderRadius: "4px",
              marginBottom: "10px",
            }}
          >
            📦 <strong>Product Data (Type Safe):</strong>{" "}
            {productResponse.data.title} (${productResponse.data.price})
            <small style={{ display: "block", opacity: 0.7 }}>
              Pulled at: {productResponse.timestamp}
            </small>
          </div>
        )}

        {orderResponse && (
          <div
            style={{
              background: "#cce5ff",
              color: "#004085",
              padding: "10px",
              borderRadius: "4px",
            }}
          >
            💳 <strong>Order Data (Type Safe):</strong> Hash ID:{" "}
            {orderResponse.data.id} | Total: ${orderResponse.data.totalAmount}
            <small style={{ display: "block", opacity: 0.7 }}>
              Pulled at: {orderResponse.timestamp}
            </small>
          </div>
        )}
      </div>

      {/* SECTION 3: CONSTRAINTS DEMO */}
      <div
        style={{
          background: "#3a3f4d",
          padding: "15px",
          borderRadius: "4px",
          marginBottom: "20px",
        }}
      >
        <h4>3. Generic Type Constraints (`extends`)</h4>
        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
          <button
            onClick={() =>
              setLogMessage(enforceIdLog({ id: 789, name: "Item A" }))
            }
            style={{ padding: "6px 12px" }}
          >
            Pass Numeric ID Object
          </button>
          <button
            onClick={() =>
              setLogMessage(enforceIdLog({ id: "UUID-XYZ", name: "Item B" }))
            }
            style={{ padding: "6px 12px" }}
          >
            Pass String ID Object
          </button>
        </div>
        {logMessage && (
          <div
            style={{
              padding: "10px",
              background: "#fff3cd",
              color: "#856404",
              fontFamily: "monospace",
              borderRadius: "4px",
            }}
          >
            {logMessage}
          </div>
        )}
      </div>

      {/* SECTION 4: UTILITY TYPES INTERACTIVE LOOKUP */}
      <div
        style={{ background: "#3a3f4d", padding: "15px", borderRadius: "4px" }}
      >
        <h4>4. Active Utility Types Transformation Demo</h4>
        <p style={{ fontSize: "14px", opacity: 0.8 }}>
          Transforming base user entity data configurations into isolated
          contexts:
        </p>

        <div
          style={{
            fontSize: "13px",
            fontFamily: "monospace",
            background: "#1e1e24",
            padding: "12px",
            borderRadius: "4px",
          }}
        >
          <p style={{ color: "#61dafb" }}>
            // Pick&lt;UserAccount, "username" | "role"&gt;
          </p>
          <p>
            Public View Context Dashboard User: {publicView.username} (
            {publicView.role.toUpperCase()})
          </p>

          <p style={{ color: "#61dafb", marginTop: "10px" }}>
            // Omit&lt;UserAccount, "id" | "joinedAt"&gt;
          </p>
          <p>Safe Creation Form Input Payload Email: {formInput.email}</p>

          <p style={{ color: "#61dafb", marginTop: "10px" }}>
            // Partial&lt;UserAccount&gt; modification check
          </p>
          <p>
            Partial update data package patch field:{" "}
            {partialEdit.role || "Not Modified"}
          </p>
        </div>
      </div>

      {/* 🚀 CHALLENGE BOX */}
      <div
        style={{
          marginTop: "25px",
          padding: "15px",
          background: "#4b3f2f",
          borderLeft: "5px solid #ff9800",
          borderRadius: "4px",
        }}
      >
        <h4>🚀 Challenge: Implement a read-only safeguard</h4>
        <p>
          1. In this file, declare an immutable system database configurations
          type alias utilizing the <code>Readonly&lt;T&gt;</code> helper mapped
          over a structure holding <code>databaseUri: string</code>.
        </p>
        <p>
          2. Try writing an assignment block updating that configuration
          property value to verify if your IDE compiler directly raises a strict
          red line block warning like Java.
        </p>
      </div>
      {/* 🚀 COMPLETED CHALLENGE BOX */}
      <div
        style={{
          padding: "15px",
          background: "#2c3e50",
          borderLeft: "5px solid #2ecc71",
          borderRadius: "4px",
        }}
      >
        <h4>🚀 Challenge: Implement a read-only safeguard (Solved)</h4>
        <p>
          Click the button below to simulate trying to overwrite the database
          URI string values at runtime.
        </p>
        <button
          onClick={handleTestMutation}
          style={{
            padding: "8px 12px",
            background: "#e74c3c",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Attempt Configuration Hack
        </button>

        {mutationError && (
          <div
            style={{
              marginTop: "15px",
              padding: "10px",
              background: "#f8d7da",
              color: "#721c24",
              borderRadius: "4px",
              fontSize: "14px",
            }}
          >
            {mutationError}
          </div>
        )}
      </div>
    </div>
  );
};

export default TypeScriptAdvanced;
