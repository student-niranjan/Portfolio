// PortfolioView.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function PortfolioView() {
  const { username } = useParams();
  const [portfolio, setPortfolio] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/profile/${username}`)
      .then(res => {
        console.log("Portfolio data:", res.data);
        setPortfolio(res.data.data || res.data); // handle both cases
      })
      .catch(err => console.error("Error loading portfolio:", err));
  }, [username]);

  if (!portfolio) return <p>Loading portfolio...</p>;

  return (
    <div className="portfolio">
      <img src={portfolio.profileImage} alt={portfolio.username} />
      <h2>{portfolio.fullName}</h2>
      <p>{portfolio.bio}</p>

      <h3>Projects</h3>
      <ul>
        {portfolio.projects?.map((proj) => (
          <li key={proj._id}>{proj.title}</li>
        ))}
      </ul>
    </div>
  );
}

