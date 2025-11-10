import React, { useState } from "react";

const DepartmentFilter = ({ departments = [], onFilterChange }) => {
    const [selectedDepartment, setSelectedDepartment] = useState("");

    const handleChange = (e) => {
        const value = e.target.value;
        setSelectedDepartment(value);
        if (onFilterChange) {
            onFilterChange(value);
        }
    };

    return (
        <div className="mb-6">
            <label
                htmlFor="departmentFilter"
                className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
            >
                Filter by Department
            </label>
            <select
                id="departmentFilter"
                value={selectedDepartment}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-800 dark:text-white shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
                <option value="">All Departments</option>
                {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                        {dept.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default DepartmentFilter;
