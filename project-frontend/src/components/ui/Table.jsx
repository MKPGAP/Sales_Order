import React from 'react';

const Table = ({ headers, children }) => {
    return (
        <div className="overflow-x-auto border border-gray-300 rounded">
            <table className="w-full text-sm text-left">
                <thead className="bg-gray-200 text-gray-700 font-semibold border-b border-gray-300">
                    <tr>
                        {headers.map((head, index) => (
                            <th key={index} className="px-4 py-2 border-r border-gray-300 last:border-r-0">
                                {head}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white">
                    {children}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
