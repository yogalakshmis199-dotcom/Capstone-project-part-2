import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getResources, updateResource } from "../service/apiService";
import "./editresource.css";

function EditResource() {
  const [resources, setResources] = useState([]);
  const [selectedId, setSelectedId] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    contact: "",
    link: ""
  });

  const [message, setMessage] = useState("");

  // Load all resources
  useEffect(() => {
    const fetchResources = async () => {
      try {
        const data = await getResources();
        setResources(data);
      } catch (error) {
        setMessage("Unable to load resources.");
      }
    };

    fetchResources();
  }, []);

  // Select resource
  const handleSelect = (e) => {
    const id = e.target.value;
    setSelectedId(id);
    setMessage("");

    const resource = resources.find(
      (item) => item.resourceId === Number(id)
    );

    if (resource) {
      setForm({
        title: resource.title || "",
        category: resource.category || "",
        description: resource.description || "",
        contact: resource.contact || "",
        link: resource.link || ""
      });
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Update resource
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await updateResource(selectedId, form);

      setMessage(data.message || "Resource updated successfully!");

      const updatedResources = resources.map((item) =>
        item.resourceId === Number(selectedId)
          ? data.data
          : item
      );

      setResources(updatedResources);

    } catch (error) {
      setMessage(
        error.response?.data?.error || "Update failed"
      );
    }
  };

  return (
    <div className="edit-resource-container">
      <h1>Edit Resource</h1>

      <select value={selectedId} onChange={handleSelect} required>
        <option value="">Select Resource ID</option>

        {resources.map((resource) => (
          <option key={resource.resourceId} value={resource.resourceId}>
            {resource.resourceId} - {resource.title}
          </option>
        ))}
      </select>

      {selectedId && (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Resource Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Safety">Safety</option>
            <option value="Education">Education</option>
            <option value="Health">Health</option>
            <option value="Helplines">Helplines</option>
            <option value="Legal">Legal</option>
            <option value="Government Schemes">Government Schemes</option>
            <option value="Support Organizations">Support Organizations</option>
          </select>

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="contact"
            placeholder="Contact Number"
            value={form.contact}
            onChange={handleChange}
          />

          <input
            type="url"
            name="link"
            placeholder="Website Link"
            value={form.link}
            onChange={handleChange}
          />

          <button type="submit">Update Resource</button>
        </form>
      )}

      {message && <p>{message}</p>}

      <Link to="/admin">Back to Dashboard</Link>
    </div>
  );
}

export default EditResource;