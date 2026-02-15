import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchOrders } from '../redux/slices/orderSlice';
import Button from '../components/ui/Button';

const Home = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { orders, ordersLoading } = useSelector((state) => state.order);

    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    return (
        <div className="p-6 bg-gray-50 min-h-screen font-sans text-gray-800">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">Sales Orders</h1>
                    <Button variant="success" onClick={() => navigate('/sales-order')} className="flex items-center gap-2">
                        <span className="text-lg">+</span> New Order
                    </Button>
                </div>

                {/* Orders Table */}
                <div className="bg-white shadow-md border border-gray-200 overflow-hidden">
                    {ordersLoading ? (
                        <div className="p-8 text-center text-gray-500">Loading orders...</div>
                    ) : orders.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            <p className="text-lg mb-2">No orders yet</p>
                            <p className="text-sm">Click "New Order" to create your first sales order.</p>
                        </div>
                    ) : (
                        <table className="w-full border-collapse text-sm text-left">
                            <thead className="bg-gray-200">
                                <tr>
                                    <th className="border border-gray-300 p-3 font-semibold">Order #</th>
                                    <th className="border border-gray-300 p-3 font-semibold">Invoice No</th>
                                    <th className="border border-gray-300 p-3 font-semibold">Date</th>
                                    <th className="border border-gray-300 p-3 font-semibold">Customer</th>
                                    <th className="border border-gray-300 p-3 font-semibold text-right">Total Excl</th>
                                    <th className="border border-gray-300 p-3 font-semibold text-right">Total Tax</th>
                                    <th className="border border-gray-300 p-3 font-semibold text-right">Total Incl</th>
                                    <th className="border border-gray-300 p-3 font-semibold text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => (
                                    <tr
                                        key={order.id}
                                        className="hover:bg-gray-50 cursor-pointer"
                                        onDoubleClick={() => navigate(`/sales-order/${order.id}`)}
                                        title="Double click to edit"
                                    >
                                        <td className="border border-gray-300 p-3">{order.id}</td>
                                        <td className="border border-gray-300 p-3">{order.invoiceNo || '-'}</td>
                                        <td className="border border-gray-300 p-3">{order.invoiceDate || '-'}</td>
                                        <td className="border border-gray-300 p-3">{order.customerName || '-'}</td>
                                        <td className="border border-gray-300 p-3 text-right">{(order.totalExcl || 0).toFixed(2)}</td>
                                        <td className="border border-gray-300 p-3 text-right">{(order.totalTax || 0).toFixed(2)}</td>
                                        <td className="border border-gray-300 p-3 text-right font-medium">{(order.totalIncl || 0).toFixed(2)}</td>
                                        <td className="border border-gray-300 p-3 text-center">
                                            <button
                                                onClick={() => navigate(`/print-order/${order.id}`)}
                                                className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline"
                                            >
                                                🖨️ Print
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
