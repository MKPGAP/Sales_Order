import axios from 'axios';

const API_BASE_URL = '/api';

// Save a sales order to the backend
export const createOrder = async (orderData) => {
    const response = await axios.post(`${API_BASE_URL}/order`, orderData);
    return response.data;
};

// Update an existing sales order
export const updateOrder = async (id, orderData) => {
    const response = await axios.put(`${API_BASE_URL}/order/${id}`, orderData);
    return response.data;
};

// Fetch all sales orders from the backend
export const getAllOrders = async () => {
    const response = await axios.get(`${API_BASE_URL}/order`);
    return response.data;
};

// Fetch a single order by ID
export const getOrderById = async (id) => {
    const response = await axios.get(`${API_BASE_URL}/order/${id}`);
    return response.data;
};
