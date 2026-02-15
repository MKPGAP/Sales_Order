import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrderById } from '../services/orderService';

const PrintOrder = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const data = await getOrderById(id);
                setOrder(data);
            } catch (error) {
                console.error('Error fetching order:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [id]);

    const handlePrint = () => {
        window.print();
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading order...</div>;
    if (!order) return <div className="p-8 text-center text-red-500">Order not found</div>;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Print button - hidden in print */}
            <div className="p-4 flex justify-between items-center print:hidden bg-white border-b border-gray-300">
                <button onClick={() => navigate('/')} className="text-blue-600 hover:underline text-sm">
                    ← Back to Orders
                </button>
                <button onClick={handlePrint}
                    className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700">
                    🖨️ Print Order
                </button>
            </div>

            {/* Printable content */}
            <div className="max-w-4xl mx-auto bg-white p-8 my-4 shadow print:shadow-none print:my-0">
                {/* Header */}
                <div className="border-b-2 border-gray-800 pb-4 mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">SALES ORDER</h1>
                    <div className="mt-2 grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p><strong>Order #:</strong> {order.id}</p>
                            <p><strong>Invoice No:</strong> {order.invoiceNo || '-'}</p>
                        </div>
                        <div className="text-right">
                            <p><strong>Date:</strong> {order.invoiceDate || '-'}</p>
                            <p><strong>Reference:</strong> {order.referenceNo || '-'}</p>
                        </div>
                    </div>
                </div>

                {/* Customer Info */}
                <div className="mb-6 text-sm">
                    <h2 className="font-bold text-gray-700 mb-2">Bill To:</h2>
                    <p className="font-semibold">{order.customerName}</p>
                </div>

                {/* Notes */}
                {order.notes && (
                    <div className="mb-6 text-sm">
                        <h2 className="font-bold text-gray-700 mb-1">Notes:</h2>
                        <p className="text-gray-600">{order.notes}</p>
                    </div>
                )}

                {/* Items Table */}
                <table className="w-full border-collapse border border-gray-400 text-sm mb-6">
                    <thead>
                        <tr className="bg-gray-800 text-white">
                            <th className="border border-gray-400 p-2 text-left">Item Code</th>
                            <th className="border border-gray-400 p-2 text-left">Description</th>
                            <th className="border border-gray-400 p-2 text-left">Note</th>
                            <th className="border border-gray-400 p-2 text-right">Qty</th>
                            <th className="border border-gray-400 p-2 text-right">Price</th>
                            <th className="border border-gray-400 p-2 text-right">Tax %</th>
                            <th className="border border-gray-400 p-2 text-right">Excl</th>
                            <th className="border border-gray-400 p-2 text-right">Tax Amt</th>
                            <th className="border border-gray-400 p-2 text-right">Incl</th>
                        </tr>
                    </thead>
                    <tbody>
                        {order.orderItems && order.orderItems.map((item, idx) => (
                            <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                <td className="border border-gray-300 p-2">{item.itemCode}</td>
                                <td className="border border-gray-300 p-2">{item.description}</td>
                                <td className="border border-gray-300 p-2">{item.note || ''}</td>
                                <td className="border border-gray-300 p-2 text-right">{item.quantity}</td>
                                <td className="border border-gray-300 p-2 text-right">{(item.price || 0).toFixed(2)}</td>
                                <td className="border border-gray-300 p-2 text-right">{(item.taxRate || 0).toFixed(2)}</td>
                                <td className="border border-gray-300 p-2 text-right">{(item.exclAmount || 0).toFixed(2)}</td>
                                <td className="border border-gray-300 p-2 text-right">{(item.taxAmount || 0).toFixed(2)}</td>
                                <td className="border border-gray-300 p-2 text-right font-medium">{(item.inclAmount || 0).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Totals */}
                <div className="flex justify-end">
                    <div className="w-64 space-y-1 text-sm">
                        <div className="flex justify-between">
                            <span>Total Excl:</span>
                            <span>{(order.totalExcl || 0).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Total Tax:</span>
                            <span>{(order.totalTax || 0).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t-2 border-gray-800 font-bold text-base">
                            <span>Total Incl:</span>
                            <span>{(order.totalIncl || 0).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrintOrder;
