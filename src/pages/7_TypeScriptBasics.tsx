import { useState } from "react";

// 1. Type Alias using a Union (Like an inline Enum)
type RequestStatus = "idle" | "success" | "error";

// 2. The Interface Challenge (The Blueprint)
interface ServerConfig {
  host: string;
  port: number;
  // This nested Union ensures NO typos can ever be written for the environment
  environment: "production" | "development";
  // challenge, add a string field 'sslCertificate'. make it optional with ?: Then try to use it in the JSX
  sslCertificate?: unknown;
  // also avoid using any. better use unknown. the compiler will force the type check before using any methods on it (see below)
}

const TypeScriptBasics = () => {
  const [status, setStatus] = useState<RequestStatus>("idle");

  // 3. Object Implementing the Interface
  // If you try to change 'development' to 'staging', your IDE will instantly show a red line!
  const [config, setConfig] = useState<ServerConfig>({
    host: "localhost",
    port: 8080,
    environment: "development",
  });

  // 2. State Controller Logic
  const handleStatusChange = (newStatus: RequestStatus) => {
    setStatus(newStatus);

    if (newStatus === 'success') {
      // Set the certificate string when success is clicked
      setConfig(prevConfig => ({
        ...prevConfig,
        sslCertificate: 'SECURE_ARES_2026_CERT'
      }));
    } else {
      // Clear the certificate (set to undefined) for 'idle' or 'error'
      // Note: We use 'undefined' in JS/TS because it matches the optional '?' type perfectly
      setConfig(prevConfig => ({
        ...prevConfig,
        sslCertificate: undefined
      }));
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>🛡️ 7. TypeScript Basics</h2>
      <p>This page demonstrates compile-time type safety via Interfaces and Unions.</p>

      {/* Controller Buttons targeting our new handler */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={() => handleStatusChange('success')} style={{ padding: '6px 12px' }}>Set Success</button>
        <button onClick={() => handleStatusChange('error')} style={{ padding: '6px 12px' }}>Set Error</button>
        <button onClick={() => handleStatusChange('idle')} style={{ padding: '6px 12px' }}>Reset Idle</button>
      </div>

      <div style={{ padding: '15px', background: status === 'success' ? '#d4edda' : '#e9ecef', borderRadius: '4px', marginBottom: '15px' }}>
        <strong>Reactive App Status:</strong> {status.toUpperCase()}
      </div>

      {/* 3. Your Short-Circuit Pattern with Type Narrowing */}
      {config.sslCertificate && typeof config.sslCertificate === "string" && (
        <div style={{ padding: '15px', background: '#fff3cd', color: '#856404', borderRadius: '4px', marginBottom: '15px' }}>
          🔒 <strong>SSL Verification Active:</strong> { config.sslCertificate.toUpperCase() }
        </div>
      )}

      <div style={{ padding: '15px', background: '#e2e3e5', borderRadius: '4px', fontFamily: 'monospace' }}>
        <h4>System Configuration Object:</h4>
        <p>Host: {config.host}</p>
        <p>Port: {config.port}</p>
        <p>Env: {config.environment}</p>
      </div>
      {/* we cant use it like this cause it might be null. the compiler wont let us: */}
      {/* config.sslCertificate.toUpperCase() */}
      {/* we need to use this operator. but then we print nothing, cause it is null.. */}
      is there a certificate here? : [{config.sslCertificate}]
      {config.sslCertificate && typeof config.sslCertificate === "string" && (
        <p>Now we have a certificate: {config.sslCertificate.toUpperCase()}</p>
      )}
    </div>
  );
};

export default TypeScriptBasics;
