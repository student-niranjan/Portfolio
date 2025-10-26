import React, { useEffect, useState } from "react";
import { getHistory, addToHistory } from "../api/userAPI";
import "./History.css";

const History = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const recordHistory = async () => {
      try {
        await addToHistory("VISITED_PROFILE"); // Example action
        const res = await getHistory();
        setHistory(res.data.data); // access data inside ApiResponse
      } catch (err) {
        console.error("History fetch error:", err.message);
      }
    };

    recordHistory();
  }, []);

  return (
    <div className="history-container">
      <h2>User Activity History</h2>
      {history.length === 0 ? (
        <p>No activity recorded yet.</p>
      ) : (
        <ul className="history-list">
          {history.map((item) => (
            <li key={item._id} className="history-item">
              <span>{item.action}</span>
              <span className="timestamp">{new Date(item.timestamp).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default History;
