import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getResources } from "../service/apiService";
import "./home.css";

function Home() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch resources using Axios
  useEffect(() => {
    const fetchResources = async () => {
      try {
        const data = await getResources();
        setResources(data);
      } catch (error) {
        setError("Unable to load resources. Please check the backend server.");
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  return (
    <div className="home-container">
      <h1>Women Support and Awareness Portal</h1>

      <p>
        Explore women's rights, government schemes, emergency helplines
        and support organizations.
      </p>

      <div className="home-buttons">
        <Link to="/admin">Admin Dashboard</Link>
        <Link to="/add-resource">Add Resource</Link>
        <Link to="/view-resources">View All Resources</Link>
      </div>

      <h2>Available Resources</h2>

      {loading && <p>Loading resources...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && resources.length === 0 && (
        <p>No resources available.</p>
      )}

      <div className="home-resource-list">
        {resources.map((resource) => (
          <div className="home-resource-card" key={resource.resourceId}>
            <h3>{resource.title}</h3>
            <span>{resource.category}</span>
            <p>{resource.description}</p>

            {resource.contact && <p>Contact: {resource.contact}</p>}

            {resource.link && (
              <a href={resource.link} target="_blank" rel="noreferrer">
                Learn More
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;