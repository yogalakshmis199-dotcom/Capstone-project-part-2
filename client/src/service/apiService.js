import axios from "axios";

const API_URL = "http://localhost:5000";

// Get all resources
export const getResources = async () => {
    const response = await axios.get(`${API_URL}/resources`);
    return response.data;
};

// Get resource by ID
export const getResourceById = async (id) => {
    const response = await axios.get(`${API_URL}/resources/${id}`);
    return response.data;
};

// Add resource
export const addResource = async (resource) => {
    const response = await axios.post(
        `${API_URL}/resources`,
        resource
    );
    return response.data;
};

// Update resource
export const updateResource = async (id, resource) => {
    const response = await axios.patch(
        `${API_URL}/resources/${id}`,
        resource
    );
    return response.data;
};

// Delete resource
export const deleteResource = async (id) => {
    const response = await axios.delete(
        `${API_URL}/resources/${id}`
    );
    return response.data;
};
// Admin Login
export const adminLogin = async (credentials) => {
    const response = await axios.post(
        `${API_URL}/admin/login`,
        credentials
    );
    return response.data;
};

// Get Resource Statistics
export const getResourcesStats = async () => {
    const response = await axios.get(`${API_URL}/resourcesStats`);
    return response.data;
};