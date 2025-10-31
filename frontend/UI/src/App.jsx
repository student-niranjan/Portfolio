import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer.jsx";
import Login from "./pages/Login";
import Register from "./pages/Registration";
import Profile from "./pages/profile";
import Home from "./pages/Home.jsx";
import PrivateRoute from "./components/PrivateRoute";
import { getCurrentUser } from "./api/userAPI";
import History from "./pages/History.jsx";
import VideoGallery from "./pages/video.jsx";
import PortfolioView from "./pages/PortfolioView.jsx";

import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getCurrentUser();
        setUser(res.data.user);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Navbar */}
        <Navbar user={user} setUser={setUser} />

        {/* Main content */}
        <main className="main-content">
          <Routes>
            {/* Home page */}
            <Route path="/" 
            element={<Home />} />
             
              <Route 
            path="/about"
             element={!user ? <Login setUser={setUser} /> : <Navigate to="/About" />}/>

            {/* Authentication routes */}
            <Route
              path="/login"
              element={!user ? <Login setUser={setUser} /> : <Navigate to="/profile" />}
            />
            <Route
              path="/register"
              element={!user ? <Register /> : <Navigate to="/profile" />}
            />
          
            
           

            {/* Protected profile page */}
            <Route
              path="/profile"
              element={
                <PrivateRoute user={user} loading={loading}>
                  <Profile user={user} setUser={setUser} />
                </PrivateRoute>
              }
            />

            {/* ✅ New route for History page */}
            <Route
              path="/history"
              element={
                <PrivateRoute user={user} loading={loading}>
                  <History />
                </PrivateRoute>
              }
            />

            <Route path="/PortfolioView" element={<PortfolioView/>} />

            < Route
            path="/VideoGallery"
            element={
              <PrivateRoute user={user} loading={loading}>
                  <VideoGallery/>
                </PrivateRoute>

            }/>

          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
