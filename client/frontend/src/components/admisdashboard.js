import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  adminLogin,
  getResourcesStats
} from "../service/apiService";
import "./admindashboard.css";

function AdminDashboard() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");
  const [totalResources, setTotalResources] = useState(0);

  // Get total resources
  useEffect(() => {
    if (isLoggedIn) {
      const fetchStats = async () => {
        try {
          const data = await getResourcesStats();
          setTotalResources(data.totalResources);
        } catch (error) {
          console.error(error);
          setMessage("Unable to load resource statistics");
        }
      };

      fetchStats();
    }
  }, [isLoggedIn]);

  // Admin Login
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await adminLogin({ username, password });

      setIsLoggedIn(true);
      setMessage("");
    } catch (error) {
      setMessage(
        error.response?.data?.error || "Invalid login details"
      );
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="dashboard-container">
        <h1>Admin Login</h1>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p>{message}</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>
      <p>Welcome to the Women Support and Awareness Portal</p>

      <div className="dashboard-stats">
        <h2>Total Resources</h2>
        <h1>{totalResources}</h1>
      </div>

      <div className="dashboard-buttons">
        <Link to="/add-resource">Add Resource</Link>
        <Link to="/edit-resource">Edit Resource</Link>
        <Link to="/view-resources">View All Resources</Link>
      </div>

      <button onClick={() => setIsLoggedIn(false)}>
        Logout
      </button>
    </div>
  );
}

export default AdminDashboard;