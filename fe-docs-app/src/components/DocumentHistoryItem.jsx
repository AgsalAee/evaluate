// src/components/DocumentHistoryItem.jsx
import React from "react";

const DocumentHistoryItem = ({ item }) => {
    return (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-5 border border-gray-200 dark:border-gray-700 transition">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-1">
                {item.revision_type.toUpperCase()} Revision
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                📄 <span className="font-medium">{item.document?.title}</span> —
                v{item.version}
            </p>

            <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                👤 {item.user?.name} | 🏢 {item.department?.name}
            </p>

            <p className="text-sm text-gray-700 dark:text-gray-200 mt-2">
                ✏️ {item.description_of_changes}
            </p>
        </div>
    );
};

export default DocumentHistoryItem;
