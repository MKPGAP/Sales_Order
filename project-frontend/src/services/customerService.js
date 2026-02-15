import axios from 'axios';

const API_BASE_URL = '/api';

// Fetch all customers from the backend
export const getAllCustomers = async () => {
    const response = await axios.get(`${API_BASE_URL}/customer`);
    return response.data;
};

// Fetch a single customer by ID
export const getCustomerById = async (id) => {
    const response = await axios.get(`${API_BASE_URL}/customer/${id}`);
    return response.data;
};
