import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addResource } from "../service/apiService";
import "./addresource.css";

function AddResource() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    resourceId: "",
    title: "",
    category: "",
    description: "",
    contact: "",
    link: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const resourceData = {
        ...form,
        resourceId: Number(form.resourceId),
      };

      const data = await addResource(resourceData);

      setMessage(data.message || "Resource added successfully!");

      setForm({
        resourceId: "",
        title: "",
        category: "",
        description: "",
        contact: "",
        link: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.error || "Unable to add resource"
      );
    }
  };

  return (
    <div className="add-resource-container">
      <h1>Add New Resource</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="resourceId"
          placeholder="Resource ID"
          value={form.resourceId}
          onChange={handleChange}
          required
        />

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
          placeholder="Resource Description"
          value={form.description}
          onChange={handleChange}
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

        <button type="submit">Add Resource</button>
      </form>

      <p>{message}</p>

      <button type="button" onClick={() => navigate("/admin")}>
        Back to Dashboard
      </button>

      <br />

      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default AddResource;