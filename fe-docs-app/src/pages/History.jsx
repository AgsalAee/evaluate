import React, { useState, useEffect } from "react";
import axios from "axios";
import DocumentHistoryItem from "../components/DocumentHistoryItem";

const HistoryPage = () => {
    const [history, setHistory] = useState([]);
    const [documents, setDocuments] = useState([]);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        axios
            .get("/api/history")
            .then((res) => setHistory(res.data.history || []));
        axios
            .get("/api/documents")
            .then((res) => setDocuments(res.data.documents || []));
    }, []);

    return (
        <div className={`${darkMode ? "dark" : ""}`}>
            <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 px-6 py-10">
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                            📜 Document History
                        </h2>
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="text-sm px-3 py-1 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                        >
                            {darkMode ? "🌙 Dark" : "☀️ Light"}
                        </button>
                    </div>

                    {/* You can customize this to be a real filter component */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium mb-1">
                            Filter (not implemented):
                        </label>
                        <select
                            className="w-full border px-3 py-2 rounded-md bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white"
                            disabled
                        >
                            <option value="">
                                (Filter feature placeholder)
                            </option>
                        </select>
                    </div>

                    <div className="space-y-4">
                        {history.length === 0 ? (
                            <p className="text-gray-500 dark:text-gray-400">
                                No revision history available.
                            </p>
                        ) : (
                            history.map((item) => (
                                <DocumentHistoryItem
                                    key={item.id}
                                    item={item}
                                />
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HistoryPage;
