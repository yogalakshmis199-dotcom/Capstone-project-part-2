import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getResources,
  deleteResource
} from "../service/apiService";
import "./viewallresource.css";

function ViewAllResource() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  // Fetch all resources using Axios
  const fetchResources = async () => {
    try {
      const data = await getResources();
      setResources(data);
    } catch (error) {
      setMessage("Unable to load resources.");
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  // Delete resource using Axios
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resource?")) {
      return;
    }

    try {
      const data = await deleteResource(id);

      setResources((previous) =>
        previous.filter((item) => item.resourceId !== id)
      );

      setMessage(data.message || "Resource deleted successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.error || "Delete failed"
      );
    }
  };

  // Search resources
  const filteredResources = resources.filter((resource) =>
    `${resource.title} ${resource.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="view-resource-container">
      <h1>All Resources</h1>

      <input
        type="text"
        className="resource-search"
        placeholder="Search resources..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {message && <p>{message}</p>}

      {filteredResources.length === 0 ? (
        <p>No resources available.</p>
      ) : (
        <div className="resource-list">
          {filteredResources.map((resource) => (
            <div className="resource-item" key={resource.resourceId}>
              <h3>{resource.title}</h3>

              <p><strong>ID:</strong> {resource.resourceId}</p>

              <p><strong>Category:</strong> {resource.category}</p>

              <p>{resource.description}</p>

              <p><strong>Contact:</strong> {resource.contact}</p>

              {resource.link && (
                <a href={resource.link} target="_blank" rel="noreferrer">
                  Visit Website
                </a>
              )}

              <div className="resource-actions">
                <Link to="/edit-resource">Edit</Link>

                <button onClick={() => handleDelete(resource.resourceId)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Link to="/admin">Back to Dashboard</Link>
    </div>
  );
}

export default ViewAllResource;