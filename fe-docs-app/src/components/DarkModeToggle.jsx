import React from "react";

const DarkModeToggle = ({ enabled, toggle }) => {
    return (
        <button
            onClick={toggle}
            className="text-sm px-3 py-1 rounded-md border bg-white dark:bg-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
            {enabled ? "🌙 Dark" : "☀️ Light"}
        </button>
    );
};

export default DarkModeToggle;
