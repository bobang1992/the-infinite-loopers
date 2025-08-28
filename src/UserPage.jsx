import { useEffect, useState } from "react";
import "./UserPage.css";

export default function UserPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const username = localStorage.getItem("username");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const loggedInUser = users.find((u) => u.username === username);
    setUser(loggedInUser || null);
  }, []);

  if (!user) {
    return (
      <div className="user-page">
        <div className="user-card">
          <h2>No user logged in</h2>
          <p>Please log in to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-page">
      <div className="user-card">
        <h2>Your Profile</h2>
        <p>
          <strong>Username:</strong> {user.username}
        </p>
        <p>
          <strong>User ID:</strong> {user.userID}
        </p>
      </div>
    </div>
  );
}
