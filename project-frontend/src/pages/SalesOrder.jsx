import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
    updateCustomerField,
    updateInvoiceField,
    addLineItem,
    updateLineItem,
    removeLineItem,
    selectItemForRow,
    saveOrderToBackend,
    updateOrderOnBackend,
    resetOrder,
    fetchCustomers,
    fetchItems,
    setOrderForEdit
} from '../redux/slices/orderSlice';
import { getOrderById } from '../services/orderService';
import Input from '../components/ui/Input';

const SalesOrder = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {
        customer,
        invoiceDetails,
        lineItems,
        customers,
        items,
        customersLoading,
        itemsLoading,
        saving
    } = useSelector((state) => state.order);

    // Initial data fetch
    useEffect(() => {
        dispatch(fetchCustomers());
        dispatch(fetchItems());
    }, [dispatch]);

    // Handle Edit Mode: Load order if ID is present
    useEffect(() => {
        if (id) {
            const loadOrder = async () => {
                try {
                    const response = await getOrderById(id);
                    dispatch(setOrderForEdit(response));
                } catch (err) {
                    console.error('Error loading order for edit:', err);
                    alert('Could not load order details.');
                }
            };
            loadOrder();
        } else {
            dispatch(resetOrder());
        }
    }, [id, dispatch]);

    // --- Calculations ---
    const calcExcl = (item) => Number(item.quantity) * Number(item.price);
    const calcTax = (item) => calcExcl(item) * (Number(item.taxRate) / 100);
    const calcIncl = (item) => calcExcl(item) + calcTax(item);

    const totalExcl = lineItems.reduce((sum, item) => sum + calcExcl(item), 0);
    const totalTax = lineItems.reduce((sum, item) => sum + calcTax(item), 0);
    const totalIncl = totalExcl + totalTax;

    // --- Handlers ---
    const handleCustomerSelect = (e) => {
        const customerId = e.target.value;
        if (customerId) {
            dispatch(updateCustomerField({ field: 'id', value: Number(customerId) }));
            // Trigger auto-fill logic (usually handled in slice or locally)
            const selected = customers.find(c => c.id === Number(customerId));
            if (selected) {
                Object.keys(selected).forEach(key => {
                    dispatch(updateCustomerField({ field: key, value: selected[key] }));
                });
            }
        } else {
            dispatch(resetOrder());
        }
    };

    const handleItemSelect = (index, field, value) => {
        if (value) {
            dispatch(selectItemForRow({ index, itemId: value }));
        } else {
            dispatch(updateLineItem({ index, field: 'itemId', value: null }));
            dispatch(updateLineItem({ index, field: 'itemCode', value: '' }));
            dispatch(updateLineItem({ index, field: 'description', value: '' }));
            dispatch(updateLineItem({ index, field: 'price', value: 0 }));
        }
    };

    const handleSave = async () => {
        if (!customer.id) {
            alert('Please select a customer');
            return;
        }

        const validLineItems = lineItems.filter(li => li.itemId);
        if (validLineItems.length === 0) {
            alert('Please add at least one item');
            return;
        }

        const orderPayload = {
            customerId: customer.id,
            invoiceNo: invoiceDetails.invoiceNo,
            invoiceDate: invoiceDetails.invoiceDate || null,
            referenceNo: invoiceDetails.referenceNo,
            notes: invoiceDetails.notes,
            orderItems: validLineItems.map(li => ({
                itemId: li.itemId,
                note: li.note,
                quantity: Number(li.quantity),
                price: Number(li.price),
                taxRate: Number(li.taxRate),
            })),
        };

        try {
            if (id) {
                await dispatch(updateOrderOnBackend({ id, orderData: orderPayload })).unwrap();
            } else {
                await dispatch(saveOrderToBackend(orderPayload)).unwrap();
            }
            dispatch(resetOrder());
            navigate('/');
        } catch (err) {
            console.error('Save error:', err);
            const errorMsg = err?.response?.data?.message || err?.message || JSON.stringify(err);
            alert('Error saving order: ' + errorMsg);
        }
    };

    // Dropdown options
    const customerOptions = [
        { value: '', label: customersLoading ? 'Loading...' : 'Select Customer' },
        ...customers.map(c => ({ value: c.id, label: c.name }))
    ];

    const itemCodeOptions = [
        { value: '', label: itemsLoading ? 'Loading...' : 'Select Code' },
        ...items.map(i => ({ value: i.id, label: `${i.itemCode} - ${i.description} ($${Number(i.price).toFixed(2)})` }))
    ];

    const itemDescOptions = [
        { value: '', label: itemsLoading ? 'Loading...' : 'Select Description' },
        ...items.map(i => ({ value: i.id, label: `${i.description} - ${i.itemCode} ($${Number(i.price).toFixed(2)})` }))
    ];

    return (
        <div className="p-6 bg-gray-50 min-h-screen font-sans text-gray-800">
            <div className="max-w-6xl mx-auto bg-white shadow-md border border-gray-200">

                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-gray-300 bg-gray-100">
                    <h1 className="text-xl font-bold">{id ? 'Edit Sales Order' : 'New Sales Order'}</h1>
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="bg-green-700 text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-green-800 disabled:bg-green-400 transition-colors flex items-center gap-2"
                    >
                        <span>✔</span> {saving ? 'Saving...' : (id ? 'Update Order' : 'Save Order')}
                    </button>
                </div>

                <div className="p-6 grid grid-cols-12 gap-8">
                    {/* Customer Details */}
                    <div className="col-span-12 md:col-span-6 space-y-3">
                        <div className="flex flex-col">
                            <label className="text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                            <select
                                className="w-full border border-gray-300 p-2 text-sm rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                                value={customer.id || ''}
                                onChange={handleCustomerSelect}
                            >
                                {customerOptions.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                        {['address1', 'address2', 'address3', 'suburb', 'state', 'postCode'].map((field) => (
                            <Input
                                key={field}
                                label={field === 'postCode' ? 'Post Code' : field.replace(/([A-Z])/g, ' $1').replace(/(\d)/g, ' $1').trim()}
                                value={customer[field] || ''}
                                readOnly
                                className="capitalize bg-gray-50"
                            />
                        ))}
                    </div>

                    {/* Invoice Details */}
                    <div className="col-span-12 md:col-span-6 space-y-3">
                        <Input
                            label="Invoice No."
                            value={invoiceDetails.invoiceNo}
                            onChange={(e) => dispatch(updateInvoiceField({ field: 'invoiceNo', value: e.target.value }))}
                        />
                        <Input
                            label="Invoice Date"
                            type="date"
                            value={invoiceDetails.invoiceDate}
                            onChange={(e) => dispatch(updateInvoiceField({ field: 'invoiceDate', value: e.target.value }))}
                        />
                        <Input
                            label="Reference No"
                            value={invoiceDetails.referenceNo}
                            onChange={(e) => dispatch(updateInvoiceField({ field: 'referenceNo', value: e.target.value }))}
                        />
                        <div className="flex flex-col">
                            <label className="text-sm font-medium text-gray-700 mb-1">Note</label>
                            <textarea
                                className="w-full border border-gray-300 p-2 text-sm rounded h-24 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                value={invoiceDetails.notes}
                                onChange={(e) => dispatch(updateInvoiceField({ field: 'notes', value: e.target.value }))}
                            />
                        </div>
                    </div>
                </div>

                {/* Item Table */}
                <div className="overflow-x-auto p-4">
                    <table className="w-full border-collapse border border-gray-300 text-sm text-left">
                        <thead className="bg-gray-200">
                            <tr>
                                {['Item Code', 'Description', 'Note', 'Qty', 'Price', 'Tax %', 'Excl', 'Tax Amt', 'Incl', ''].map(head => (
                                    <th key={head} className="border border-gray-300 p-2 font-semibold">{head}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {lineItems.map((lineItem, idx) => {
                                const excl = calcExcl(lineItem);
                                const taxAmt = calcTax(lineItem);
                                const incl = calcIncl(lineItem);

                                return (
                                    <tr key={idx} className="hover:bg-gray-50">
                                        <td className="border border-gray-300">
                                            <select
                                                className="w-full p-1 outline-none bg-transparent text-sm"
                                                value={lineItem.itemId || ''}
                                                onChange={(e) => handleItemSelect(idx, 'itemCode', e.target.value)}
                                            >
                                                {itemCodeOptions.map(opt => (
                                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="border border-gray-300">
                                            <select
                                                className="w-full p-1 outline-none bg-transparent text-sm"
                                                value={lineItem.itemId || ''}
                                                onChange={(e) => handleItemSelect(idx, 'description', e.target.value)}
                                            >
                                                {itemDescOptions.map(opt => (
                                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="border border-gray-300">
                                            <input
                                                className="w-full p-1 outline-none bg-transparent"
                                                value={lineItem.note}
                                                onChange={(e) => dispatch(updateLineItem({ index: idx, field: 'note', value: e.target.value }))}
                                            />
                                        </td>
                                        <td className="border border-gray-300">
                                            <input
                                                className="w-full p-1 outline-none bg-transparent"
                                                type="number"
                                                min="0"
                                                value={lineItem.quantity}
                                                onChange={(e) => dispatch(updateLineItem({ index: idx, field: 'quantity', value: e.target.value }))}
                                            />
                                        </td>
                                        <td className="border border-gray-300 p-2 bg-gray-50 text-right">
                                            {Number(lineItem.price).toFixed(2)}
                                        </td>
                                        <td className="border border-gray-300">
                                            <input
                                                className="w-full p-1 outline-none bg-transparent"
                                                type="number"
                                                min="0"
                                                value={lineItem.taxRate}
                                                onChange={(e) => dispatch(updateLineItem({ index: idx, field: 'taxRate', value: e.target.value }))}
                                            />
                                        </td>
                                        <td className="border border-gray-300 p-2 bg-gray-50 text-right">{excl.toFixed(2)}</td>
                                        <td className="border border-gray-300 p-2 bg-gray-50 text-right">{taxAmt.toFixed(2)}</td>
                                        <td className="border border-gray-300 p-2 bg-gray-50 text-right font-medium">{incl.toFixed(2)}</td>
                                        <td className="border border-gray-300 p-1 text-center">
                                            {lineItems.length > 1 && (
                                                <button
                                                    onClick={() => dispatch(removeLineItem(idx))}
                                                    className="text-red-500 hover:text-red-700 text-lg font-bold"
                                                    title="Remove line"
                                                >✕</button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    <button
                        onClick={() => dispatch(addLineItem())}
                        className="mt-2 text-blue-600 text-sm hover:underline"
                    >
                        + Add Line Item
                    </button>
                </div>

                {/* Totals */}
                <div className="p-6 bg-gray-50 flex justify-end">
                    <div className="w-full md:w-64 space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-sm">Total Excl</span>
                            <input readOnly value={totalExcl.toFixed(2)} className="border border-gray-300 p-1 text-right text-sm w-32 bg-white" />
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm">Total Tax</span>
                            <input readOnly value={totalTax.toFixed(2)} className="border border-gray-300 p-1 text-right text-sm w-32 bg-white" />
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-gray-300">
                            <span className="font-bold">Total Incl</span>
                            <input readOnly value={totalIncl.toFixed(2)} className="border border-gray-300 p-1 text-right text-sm w-32 bg-white font-bold" />
                        </div>
                    </div>
                </div>
            </div>
            {/* Navigation back */}
            <div className="max-w-6xl mx-auto mt-4">
                <button onClick={() => navigate('/')} className="text-blue-600 hover:underline text-sm flex items-center gap-1">
                    ← Back to Home
                </button>
            </div>
        </div>
    );
};

export default SalesOrder;
