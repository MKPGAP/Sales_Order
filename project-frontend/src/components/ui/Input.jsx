import React from 'react';

const Input = ({ label, type = 'text', value, onChange, className = '', ...props }) => {
    return (
        <div className={`flex flex-col ${className}`}>
            {label && <label className="text-sm font-medium text-gray-700 mb-1">{label}</label>}
            <input
                type={type}
                value={value}
                onChange={onChange}
                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                {...props}
            />
        </div>
    );
};

export default Input;
