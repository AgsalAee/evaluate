import React, { useState, useEffect } from "react";
import axios from "axios";
import DocumentCard from "../components/DocumentCard";
import DepartmentFilter from "../components/DepartmentFilter";
import DarkModeToggle from "../components/DarkModeToggle";
import DocumentModal from "../components/DocumentModal";

const DocumentsPage = () => {
    const [documents, setDocuments] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [darkMode, setDarkMode] = useState(false);

    const [showModal, setShowModal] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState("");

    const [form, setForm] = useState({
        remarks_number: "",
        title: "",
        department_id: "",
        type: "",
        description: "",
        file: null,
    });

    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState(null);

    useEffect(() => {
        axios
            .get("/api/doc")
            .then((response) => {
                setDocuments(response.data.documents || []);
            })
            .catch((error) => {
                console.error("Error fetching documents:", error);
            });

        axios
            .get("/api/departments")
            .then((response) => {
                setDepartments(response.data || []);
            })
            .catch((error) => {
                console.error("Error fetching departments:", error);
            });
    }, []);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);
        const formData = new FormData();

        for (const key in form) {
            formData.append(key, form[key]);
        }

        try {
            const res = await axios.post("/api/documents", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setMessage("✅ Document uploaded successfully!");
            setShowModal(false);
        } catch (err) {
            if (err.response && err.response.status === 422) {
                const errors = err.response.data.errors;
                const errorMessages = Object.values(errors).flat().join(" ");
                setMessage(`❌ ${errorMessages}`);
            } else {
                setMessage("❌ Upload failed");
            }
            console.error(err);
        } finally {
            setUploading(false);
        }
    };

    const handleViewClick = async (id) => {
        try {
            const res = await axios.get(`/api/documents/${id}`);
            setSelectedDocument(res.data.document);
            setViewModalOpen(true);
        } catch (err) {
            console.error("Error fetching document details:", err);
        }
    };
    const handleDeleteClick = async (id) => {
        if (!window.confirm("Are you sure you want to delete this document?")) {
            return;
        }
        try {
            await axios.delete(`/api/documents/${id}`);
            setDocuments((prev) => prev.filter((doc) => doc.id !== id));
            setMessage("🗑️ Document deleted successfully.");
        } catch (err) {
            console.error("Delete error:", err);
            setMessage("❌ Failed to delete document.");
        }
    };
    return (
        <div className={`${darkMode ? "dark" : ""}`}>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 text-gray-800 dark:text-gray-100 transition-colors">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-red-600 dark:text-red-400 font-bold text-xl">
                            📄 Document Distribution
                        </h2>
                        <button
                            onClick={() => setShowModal(true)}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            + Import Document
                        </button>
                        {showModal && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                                <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md w-full max-w-lg">
                                    <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
                                        Upload New Document
                                    </h3>
                                    <form
                                        onSubmit={handleSubmit}
                                        className="space-y-4"
                                    >
                                        <input
                                            type="text"
                                            name="remarks_number"
                                            placeholder="Remarks Number"
                                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                                            onChange={handleChange}
                                            required
                                        />
                                        <input
                                            type="text"
                                            name="title"
                                            placeholder="Document Title"
                                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                                            onChange={handleChange}
                                            required
                                        />
                                        <input
                                            type="text"
                                            name="type"
                                            placeholder="Type"
                                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                                            onChange={handleChange}
                                            required
                                        />
                                        <select
                                            name="department_id"
                                            value={form.department_id}
                                            onChange={handleChange}
                                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                                            required
                                        >
                                            <option value="">
                                                Select Department
                                            </option>
                                            {departments.length === 0 ? (
                                                <option>
                                                    Loading departments...
                                                </option>
                                            ) : (
                                                departments.map((dept) => (
                                                    <option
                                                        key={dept.id}
                                                        value={dept.id}
                                                    >
                                                        {dept.name}
                                                    </option>
                                                ))
                                            )}
                                        </select>
                                        <textarea
                                            name="description"
                                            rows="3"
                                            placeholder="Description"
                                            className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                        <input
                                            type="file"
                                            name="file"
                                            accept=".pdf,.docx"
                                            onChange={handleChange}
                                            required
                                            className="block text-sm text-gray-500 dark:text-gray-300"
                                        />

                                        <div className="flex justify-end space-x-2 mt-4">
                                            <button
                                                type="button"
                                                className="px-4 py-2 rounded bg-gray-300 dark:bg-gray-700 dark:text-white hover:bg-gray-400"
                                                onClick={() =>
                                                    setShowModal(false)
                                                }
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                disabled={uploading}
                                                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                                            >
                                                {uploading
                                                    ? "Uploading..."
                                                    : "Upload"}
                                            </button>
                                        </div>
                                    </form>
                                    {message && (
                                        <div className="mt-4 text-sm text-center text-green-600 dark:text-green-400">
                                            {message}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <DarkModeToggle
                            enabled={darkMode}
                            toggle={() => setDarkMode(!darkMode)}
                        />
                    </div>

                    <div className="mb-6">
                        <DepartmentFilter departments={departments} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Array.isArray(documents) && documents.length > 0 ? (
                            documents.map((doc) => (
                                <DocumentCard
                                    key={doc.id}
                                    document={doc}
                                    onViewClick={handleViewClick}
                                    onDeleteClick={handleDeleteClick}
                                />
                            ))
                        ) : (
                            <p className="text-gray-500 dark:text-gray-400 col-span-full">
                                No documents found or still loading...
                            </p>
                        )}
                    </div>
                </div>
            </div>
            {viewModalOpen && selectedDocument && (
                <DocumentModal
                    document={selectedDocument}
                    onClose={() => {
                        setViewModalOpen(false);
                        setSelectedDocument(null);
                    }}
                />
            )}
        </div>
    );
};

export default DocumentsPage;
