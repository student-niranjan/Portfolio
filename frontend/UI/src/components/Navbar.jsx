import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../api/userAPI";
import "./nav.css";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">MyPortfolio</Link>
      </div>

      <div className="nav-links">
        {!user ? (
          <>
           <Link to="/PortfolioView">Profile</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/About">About Me</Link>
          
            
          </>
        ) : (
          <>
            <Link to="/profile">Profile</Link>
            <Link to="/history">History</Link> {/* ✅ Now it shows here */}
            <Link to="/VideoGallery">Videoes</Link>
            
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
