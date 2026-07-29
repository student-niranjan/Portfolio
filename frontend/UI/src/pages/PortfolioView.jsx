import React, { useEffect, useState } from "react";
import "./Portfolio.css";
import { fetchData } from "../api/videopAPI";

function PortfolioView() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetchData();

        console.log("Fetched data:", res.data.data);

        setItems(res.data.data || []);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load portfolio.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  if (error) {
    return (
      <h2 style={{ textAlign: "center", color: "red" }}>
        {error}
      </h2>
    );
  }

  return (
    <div>
      <marquee>
        <h1>The people who created a portfolio and uploaded videos!</h1>
      </marquee>

      <div className="container">
        {items.length > 0 ? (
          items.map((item) => (
            <div className="coverphoto" key={item._id}>
              {/* Cover Image */}
              <img
                src={
                  item.coverImage ||
                  "https://via.placeholder.com/800x250?text=No+Cover+Image"
                }
                alt="Cover"
                className="cover-image"
              />

              {/* Profile Image */}
              <img
                className="profile"
                src={
                  item.avatar ||
                  "https://via.placeholder.com/150?text=No+Avatar"
                }
                alt="Profile"
              />

              {/* User Details */}
              <div className="details">
                <h3>{item.fullName || item.username}</h3>
                <p>{item.email}</p>
              </div>
            </div>
          ))
        ) : (
          <h2 style={{ textAlign: "center" }}>
            No portfolio found.
          </h2>
        )}
      </div>
    </div>
  );
}

export default PortfolioView;
