import axios from 'axios';

const API_BASE_URL = '/api';

// Fetch all items from the backend
export const getAllItems = async () => {
    const response = await axios.get(`${API_BASE_URL}/item`);
    return response.data;
};

// Fetch a single item by ID
export const getItemById = async (id) => {
    const response = await axios.get(`${API_BASE_URL}/item/${id}`);
    return response.data;
};
