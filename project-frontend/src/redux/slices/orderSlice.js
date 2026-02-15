import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAllCustomers } from '../../services/customerService';
import { getAllItems } from '../../services/itemService';
import { createOrder, updateOrder, getAllOrders } from '../../services/orderService';

// Async thunk to fetch all customers from the backend
export const fetchCustomers = createAsyncThunk(
    'order/fetchCustomers',
    async () => {
        try {
            const data = await getAllCustomers();
            if (data && data.length > 0) return data;
        } catch (e) {
            console.warn('Backend unavailable for customers, using fallback data.');
        }
        // Fallback sample customers when backend is not available
        return [
            { id: 1, name: 'Acme Corporation', address1: '100 Main St', address2: '', address3: '', suburb: 'Sydney', state: 'NSW', postCode: '2000' },
            { id: 2, name: 'Globex Industries', address1: '45 Enterprise Rd', address2: 'Suite 12', address3: '', suburb: 'Melbourne', state: 'VIC', postCode: '3000' },
            { id: 3, name: 'Initech Pty Ltd', address1: '88 Technology Pkwy', address2: '', address3: '', suburb: 'Brisbane', state: 'QLD', postCode: '4000' },
            { id: 4, name: 'Umbrella Corp', address1: '22 Research Blvd', address2: 'Level 5', address3: '', suburb: 'Perth', state: 'WA', postCode: '6000' },
        ];
    }
);

// Async thunk to fetch all items from the backend
export const fetchItems = createAsyncThunk(
    'order/fetchItems',
    async () => {
        try {
            const data = await getAllItems();
            if (data && data.length > 0) return data;
        } catch (e) {
            console.warn('Backend unavailable for items, using fallback data.');
        }
        // Fallback sample items when backend is not available
        return [
            { id: 1, itemCode: 'ITEM001', description: 'Widget A', price: 25.00 },
            { id: 2, itemCode: 'ITEM002', description: 'Widget B', price: 45.50 },
            { id: 3, itemCode: 'ITEM003', description: 'Gadget X', price: 120.00 },
            { id: 4, itemCode: 'ITEM004', description: 'Gadget Y', price: 89.99 },
            { id: 5, itemCode: 'ITEM005', description: 'Service Pack Standard', price: 200.00 },
            { id: 6, itemCode: 'ITEM006', description: 'Service Pack Premium', price: 350.00 },
            { id: 7, itemCode: 'ITEM007', description: 'Accessory Kit', price: 15.75 },
            { id: 8, itemCode: 'ITEM008', description: 'Maintenance Plan', price: 500.00 },
        ];
    }
);

// Async thunk to save order to backend
export const saveOrderToBackend = createAsyncThunk(
    'order/saveOrderToBackend',
    async (orderData) => {
        const data = await createOrder(orderData);
        return data;
    }
);

// Async thunk to update order on backend
export const updateOrderOnBackend = createAsyncThunk(
    'order/updateOrderOnBackend',
    async ({ id, orderData }) => {
        const data = await updateOrder(id, orderData);
        return data;
    }
);

// Async thunk to fetch all orders from backend
export const fetchOrders = createAsyncThunk(
    'order/fetchOrders',
    async () => {
        const data = await getAllOrders();
        return data;
    }
);

const initialState = {
    // Data from API
    customers: [],
    customersLoading: false,
    customersError: null,
    items: [],                // Items from API
    itemsLoading: false,
    itemsError: null,
    orders: [],               // Saved orders from API
    ordersLoading: false,
    ordersError: null,
    // Current order being edited
    customer: {
        id: null,
        name: '',
        address1: '',
        address2: '',
        address3: '',
        suburb: '',
        state: '',
        postCode: '',
    },
    invoiceDetails: {
        invoiceNo: '',
        invoiceDate: '',
        referenceNo: '',
        notes: '',
    },
    lineItems: [
        { itemId: null, itemCode: '', description: '', note: '', quantity: 0, price: 0, taxRate: 0 }
    ],
    saving: false,
    saveError: null,
};

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        updateCustomerField: (state, action) => {
            const { field, value } = action.payload;
            state.customer[field] = value;
        },
        updateInvoiceField: (state, action) => {
            const { field, value } = action.payload;
            state.invoiceDetails[field] = value;
        },
        addLineItem: (state) => {
            state.lineItems.push({ itemId: null, itemCode: '', description: '', note: '', quantity: 0, price: 0, taxRate: 0 });
        },
        removeLineItem: (state, action) => {
            if (state.lineItems.length > 1) {
                state.lineItems.splice(action.payload, 1);
            }
        },
        updateLineItem: (state, action) => {
            const { index, field, value } = action.payload;
            state.lineItems[index][field] = value;
        },
        // Select item by code or description - auto-fill the other field + price
        selectItemForRow: (state, action) => {
            const { index, itemId } = action.payload;
            const selected = state.items.find(i => i.id === Number(itemId));
            if (selected) {
                state.lineItems[index].itemId = selected.id;
                state.lineItems[index].itemCode = selected.itemCode;
                state.lineItems[index].description = selected.description;
                state.lineItems[index].price = selected.price;
            }
        },
        setOrderForEdit: (state, action) => {
            const order = action.payload;
            state.customer = {
                id: order.customerId,
                name: order.customerName || '',
                address1: '',
                address2: '',
                address3: '',
                suburb: '',
                state: '',
                postCode: '',
            };
            const fullCustomer = state.customers.find(c => c.id === order.customerId);
            if (fullCustomer) {
                state.customer = { ...state.customer, ...fullCustomer };
            }

            state.invoiceDetails = {
                invoiceNo: order.invoiceNo || '',
                invoiceDate: order.invoiceDate || '',
                referenceNo: order.referenceNo || '',
                notes: order.notes || '',
            };

            state.lineItems = order.orderItems.map(item => ({
                itemId: item.itemId,
                itemCode: item.itemCode,
                description: item.description,
                note: item.note || '',
                quantity: item.quantity || 0,
                price: item.price || 0,
                taxRate: item.taxRate || 0,
            }));
        },
        resetOrder: (state) => {
            state.customer = initialState.customer;
            state.invoiceDetails = initialState.invoiceDetails;
            state.lineItems = [{ itemId: null, itemCode: '', description: '', note: '', quantity: 0, price: 0, taxRate: 0 }];
            state.saving = false;
            state.saveError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Customers
            .addCase(fetchCustomers.pending, (state) => { state.customersLoading = true; state.customersError = null; })
            .addCase(fetchCustomers.fulfilled, (state, action) => { state.customersLoading = false; state.customers = action.payload; })
            .addCase(fetchCustomers.rejected, (state, action) => { state.customersLoading = false; state.customersError = action.error.message; })
            // Items
            .addCase(fetchItems.pending, (state) => { state.itemsLoading = true; state.itemsError = null; })
            .addCase(fetchItems.fulfilled, (state, action) => { state.itemsLoading = false; state.items = action.payload; })
            .addCase(fetchItems.rejected, (state, action) => { state.itemsLoading = false; state.itemsError = action.error.message; })
            // Save order
            .addCase(saveOrderToBackend.pending, (state) => { state.saving = true; state.saveError = null; })
            .addCase(saveOrderToBackend.fulfilled, (state) => { state.saving = false; })
            .addCase(saveOrderToBackend.rejected, (state, action) => { state.saving = false; state.saveError = action.error.message; })
            // Update order
            .addCase(updateOrderOnBackend.pending, (state) => { state.saving = true; state.saveError = null; })
            .addCase(updateOrderOnBackend.fulfilled, (state) => { state.saving = false; })
            .addCase(updateOrderOnBackend.rejected, (state, action) => { state.saving = false; state.saveError = action.error.message; })
            // Fetch orders
            .addCase(fetchOrders.pending, (state) => { state.ordersLoading = true; state.ordersError = null; })
            .addCase(fetchOrders.fulfilled, (state, action) => { state.ordersLoading = false; state.orders = action.payload; })
            .addCase(fetchOrders.rejected, (state, action) => { state.ordersLoading = false; state.ordersError = action.error.message; });
    },
});

export const {
    updateCustomerField, updateInvoiceField,
    addLineItem, removeLineItem, updateLineItem, selectItemForRow,
    setOrderForEdit, resetOrder
} = orderSlice.actions;
export default orderSlice.reducer;
