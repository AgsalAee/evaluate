import React, { useState } from "react";
import axios from "axios";
import DocumentModal from "./DocumentModal";

const DocumentCard = ({ document, onViewClick, onDeleteClick }) => {
    const fileUrl = document.file_url || document.file_path;

    return (
        <div className="bg-white rounded-xl shadow-md p-5 transition-transform hover:scale-[1.02]">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {document.title}
            </h3>
            <p className="text-sm text-gray-600 mb-1">
                Department: {document.department?.name || "-"}
            </p>
            <p className="text-sm text-gray-600 mb-1">
                Created: {document.created_at}
            </p>
            <p className="text-sm text-gray-600 mb-3">
                Updated: {document.updated_at}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
                <button
                    onClick={() => onViewClick(document.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-1 rounded-md"
                >
                    View
                </button>

                {fileUrl ? (
                    <a
                        href={`${
                            import.meta.env.VITE_BACKEND_URL
                        }/storage/${fileUrl}`}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-sky-500 hover:bg-sky-600 text-white text-sm px-4 py-1 rounded-md"
                    >
                        Download
                    </a>
                ) : (
                    <span className="bg-gray-300 text-white text-sm px-4 py-1 rounded-md cursor-not-allowed inline-block">
                        Download
                    </span>
                )}

                <button className="bg-gray-500 hover:bg-gray-600 text-white text-sm px-4 py-1 rounded-md">
                    Edit
                </button>
                <button
                    onClick={() => onDeleteClick(document.id)}
                    className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-1 rounded-md"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default DocumentCard;
