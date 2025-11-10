import React, { useEffect, useState } from "react";
import axios from "axios";
const DocumentModal = ({ document, onClose }) => {
    if (!document) return null;

    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const fileUrl = `${backendUrl}/storage/${document.file_url}`;
    // const fileUrl = `/storage/${document.file_url}`;
    const isPDF = fileUrl.endsWith(".pdf");
    const isExcel = fileUrl.endsWith(".xls") || fileUrl.endsWith(".xlsx");

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-xl shadow-xl p-6 w-[90%] max-w-3xl relative">
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl font-bold"
                >
                    ×
                </button>

                <h2 className="text-2xl font-bold mb-2">{document.title}</h2>
                <p className="text-sm text-gray-700 mb-1">
                    Department: {document.department?.name}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                    Remarks Number: {document.remarks_number}
                </p>

                <div className="mt-4 border-t pt-4">
                    {isPDF ? (
                        <iframe
                            src={fileUrl}
                            title="PDF Preview"
                            className="w-full h-[400px] border"
                        />
                    ) : isExcel ? (
                        <a
                            href={fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline text-blue-600"
                        >
                            Open Excel File
                        </a>
                    ) : (
                        <div className="text-sm text-red-600">
                            Unsupported file type.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default DocumentModal;
