import React, { useState } from "react";
import "./UserInfo.css";

const UserInfo = ({ name, email, country }) => {
  const [showEmail, setShowEmail] = useState(true);

  return (
    <div className="user-card">
      <h2>User Info</h2>
      <p><strong>Name:</strong> {name}</p>
      {showEmail && <p><strong>Email:</strong> {email}</p>}
      <p><strong>Country:</strong> {country}</p>
      <button onClick={() => setShowEmail(!showEmail)}>
        {showEmail ? "Hide Email" : "Show Email"}
      </button>
    </div>
  );
};

export default UserInfo;
