const ObjectsDestructuring = () => {
  // Mock data representing a user profile from a database
  const userProfile = {
    username: "java_guru",
    email: "dev@sandbox.com",
    details: {
      country: "Greece",
      status: "Active",
    },
  };
  const {
    username,
    email,
    details: { country, status },
  } = userProfile;

  const updatedProfile = { ...userProfile, username: "typescript_ninja" };
  // this only copied the primitive types. the details was not coppied. the reference only
  // if i change updatedProfile.details.country = 'UAE', then both users change country
  updatedProfile.details.country = 'UAE';
  const deepCopyProfile = { ...userProfile, details: { ...userProfile.details}, username : 'typescript_samurai'}
  deepCopyProfile.details.country = 'Japan';
//   const {
//     username,
//     email,
//     details: { country, status },
//   } = updatedProfile;

  return (
    <div style={{ padding: "20px" }}>
      <h2>📦 3. Objects & Destructuring</h2>

      <p>Unpacking data efficiently using modern shorthand patterns.</p>
      <div
        style={{
          padding: "15px",
          background: "#e9ecef",
          borderRadius: "4px",
          lineHeight: "1.6",
        }}
      >
        <p>
          <strong>Username:</strong> {username}
        </p>
        <p>
          <strong>Email:</strong> {email}
        </p>
        <p>
          <strong>Country:</strong> {country}
        </p>
        <p>
          <strong>Country after assignment of updatedProfile:</strong> {userProfile.details.country}
        </p>
        <p>
          <strong>Status:</strong> {status}
        </p>
      </div>

      <p>Shallow copy using spread operator.</p>
      <div
        style={{
          padding: "15px",
          background: "#e9ecef",
          borderRadius: "4px",
          lineHeight: "1.6",
        }}
      >
        <p>
          <strong>Username:</strong> {updatedProfile.username}
        </p>
        <p>
          <strong>Email:</strong> {updatedProfile.email}
        </p>
        <p>
          <strong>Country:</strong> {updatedProfile.details.country}
        </p>
        <p>
          <strong>Status:</strong> {updatedProfile.details.status}
        </p>
      </div>

      <p>Deep copy using spread operator for every non-primitive subtype.</p>
      <div
        style={{
          padding: "15px",
          background: "#e9ecef",
          borderRadius: "4px",
          lineHeight: "1.6",
        }}
      >
        <p>
          <strong>Username:</strong> {deepCopyProfile.username}
        </p>
        <p>
          <strong>Email:</strong> {deepCopyProfile.email}
        </p>
        <p>
          <strong>Country:</strong> {deepCopyProfile.details.country}
        </p>
        <p>
          <strong>Status:</strong> {deepCopyProfile.details.status}
        </p>
      </div>
    </div>
  );
};

export default ObjectsDestructuring;
