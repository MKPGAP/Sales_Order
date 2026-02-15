import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCustomer, updateInvoice, updateItem, addItemRow } from '../store/orderSlice';

const SalesOrder = () => {
  const dispatch = useDispatch();
  const { customer, invoiceDetails, items } = useSelector((state) => state.order);

  // Calculate Totals
  const totalExcl = items.reduce((sum, item) => sum + (Number(item.quantity) * Number(item.price)), 0);
  const totalTax = items.reduce((sum, item) => sum + (Number(item.quantity) * Number(item.price) * (Number(item.taxRate) / 100)), 0);

  return (
    <div className="p-6 bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="max-w-6xl mx-auto bg-white shadow-md border border-gray-200">

        {/* Header - Save Order */}
        <div className="flex justify-between items-center p-4 border-b border-gray-300 bg-gray-100">
          <h1 className="text-xl font-bold">Sales Order</h1>
          <button className="flex items-center gap-2 bg-white border border-gray-400 px-4 py-1 rounded hover:bg-gray-200 transition">
            <span className="text-green-600">✔</span> Save Order
          </button>
        </div>

        <div className="p-6 grid grid-cols-12 gap-8">
          {/* Section 1 & 2: Customer Details */}
          <div className="col-span-12 md:col-span-6 space-y-3">
            <div className="grid grid-cols-4 items-center">
              <label className="text-sm font-medium">Customer Name</label>
              <select
                className="col-span-3 border border-gray-300 p-1 text-sm rounded focus:ring-1 focus:ring-blue-500"
                onChange={(e) => dispatch(setCustomer({ ...customer, name: e.target.value }))}
                value={customer.name}
              >
                <option value="">Select Customer</option>
                <option value="Customer A">Customer A</option>
                <option value="Customer B">Customer B</option>
              </select>
            </div>
            {['address1', 'address2', 'address3', 'suburb', 'state', 'postCode'].map((field) => (
              <div key={field} className="grid grid-cols-4 items-center">
                <label className="text-sm font-medium capitalize">{field.replace('postCode', 'Post Code')}</label>
                <input
                  type="text"
                  value={customer[field]}
                  onChange={(e) => dispatch(setCustomer({ ...customer, [field]: e.target.value }))}
                  className="col-span-3 border border-gray-300 bg-white p-1 text-sm rounded"
                />
              </div>
            ))}
          </div>

          {/* Section 3: Invoice Details */}
          <div className="col-span-12 md:col-span-6 space-y-3">
            <div className="grid grid-cols-4 items-center">
              <label className="text-sm font-medium">Invoice No.</label>
              <input
                type="text"
                className="col-span-3 border border-gray-300 p-1 text-sm rounded"
                value={invoiceDetails.invoiceNo}
                onChange={(e) => dispatch(updateInvoice({ invoiceNo: e.target.value }))}
              />
            </div>
            <div className="grid grid-cols-4 items-center">
              <label className="text-sm font-medium">Invoice Date</label>
              <input
                type="date"
                className="col-span-3 border border-gray-300 p-1 text-sm rounded"
                value={invoiceDetails.invoiceDate}
                onChange={(e) => dispatch(updateInvoice({ invoiceDate: e.target.value }))}
              />
            </div>
            <div className="grid grid-cols-4 items-center">
              <label className="text-sm font-medium">Reference no</label>
              <input
                type="text"
                className="col-span-3 border border-gray-300 p-1 text-sm rounded"
                value={invoiceDetails.referenceNo}
                onChange={(e) => dispatch(updateInvoice({ referenceNo: e.target.value }))}
              />
            </div>
            <textarea
              className="w-full border border-gray-300 p-2 text-sm rounded h-24 mt-2"
              placeholder="Notes..."
              value={invoiceDetails.notes}
              onChange={(e) => dispatch(updateInvoice({ notes: e.target.value }))}
            ></textarea>
          </div>
        </div>

        {/* Section 4 & 5: Item Table */}
        <div className="overflow-x-auto p-4">
          <table className="w-full border-collapse border border-gray-300 text-sm text-left">
            <thead className="bg-gray-200">
              <tr>
                {['Item Code', 'Description', 'Note', 'Qty', 'Price', 'Tax %', 'Excl', 'Tax Amt', 'Incl'].map(head => (
                  <th key={head} className="border border-gray-300 p-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => {
                const excl = Number(item.quantity) * Number(item.price);
                const taxAmt = excl * (Number(item.taxRate) / 100);
                const incl = excl + taxAmt;

                return (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="border border-gray-300">
                      <input
                        className="w-full p-1 outline-none"
                        type="text"
                        value={item.itemCode}
                        onChange={(e) => dispatch(updateItem({ index: idx, field: 'itemCode', value: e.target.value }))}
                      />
                    </td>
                    <td className="border border-gray-300">
                      <input
                        className="w-full p-1 outline-none"
                        type="text"
                        value={item.description}
                        onChange={(e) => dispatch(updateItem({ index: idx, field: 'description', value: e.target.value }))}
                      />
                    </td>
                    <td className="border border-gray-300">
                      <input
                        className="w-full p-1 outline-none"
                        type="text"
                        value={item.note}
                        onChange={(e) => dispatch(updateItem({ index: idx, field: 'note', value: e.target.value }))}
                      />
                    </td>
                    <td className="border border-gray-300">
                      <input
                        className="w-full p-1 outline-none"
                        type="number"
                        value={item.quantity}
                        onChange={(e) => dispatch(updateItem({ index: idx, field: 'quantity', value: e.target.value }))}
                      />
                    </td>
                    <td className="border border-gray-300">
                      <input
                        className="w-full p-1 outline-none"
                        type="number"
                        value={item.price}
                        onChange={(e) => dispatch(updateItem({ index: idx, field: 'price', value: e.target.value }))}
                      />
                    </td>
                    <td className="border border-gray-300">
                      <input
                        className="w-full p-1 outline-none"
                        type="number"
                        value={item.taxRate}
                        onChange={(e) => dispatch(updateItem({ index: idx, field: 'taxRate', value: e.target.value }))}
                      />
                    </td>
                    <td className="border border-gray-300 p-2 bg-gray-50 text-right">{excl.toFixed(2)}</td>
                    <td className="border border-gray-300 p-2 bg-gray-50 text-right">{taxAmt.toFixed(2)}</td>
                    <td className="border border-gray-300 p-2 bg-gray-50 text-right font-medium">{incl.toFixed(2)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <button
            onClick={() => dispatch(addItemRow())}
            className="mt-2 text-blue-600 text-sm hover:underline"
          >
            + Add Line Item
          </button>
        </div>

        {/* Section 6: Totals */}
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
              <input readOnly value={(totalExcl + totalTax).toFixed(2)} className="border border-gray-300 p-1 text-right text-sm w-32 bg-white font-bold" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesOrder;