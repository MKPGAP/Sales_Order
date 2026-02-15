import React from 'react';

const Select = ({ label, value, onChange, options = [], className = '', ...props }) => {
    return (
        <div className={`flex flex-col ${className}`}>
            {label && <label className="text-sm font-medium text-gray-700 mb-1">{label}</label>}
            <select
                value={value}
                onChange={onChange}
                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                {...props}
            >
                {options.map((option, index) => (
                    <option key={index} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Select;
