import { Navigate } from "react-router-dom";

export default function PrivateRoute({ user, children, loading }) {
  // If still checking user auth, show loading
  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  // If user exists, render children, else redirect
  return user ? children : <Navigate to="/login" />;
}
