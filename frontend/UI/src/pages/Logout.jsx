import React from "react";
import { logoutUser } from "../api/userAPI";
import "./logout.css";

export default function Logout() {
  const handleLogout = async () => {
    try {
      await logoutUser(); // call the correct API function
      alert("Logged out ✅");
      window.location.href = "/login"; // redirect to login page
    } catch (err) {
      console.error(err);
      alert("Logout failed ❌");
    }
  };

  return (
    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  );
}
