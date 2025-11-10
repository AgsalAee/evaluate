import React, { useState, useEffect } from "react";
import axios from "axios";

const SubmitRevisionPage = () => {
    const [documents, setDocuments] = useState([]);
    const [selectedDocumentId, setSelectedDocumentId] = useState(null);
    const [revisionType, setRevisionType] = useState("");
    const [description, setDescription] = useState("");
    const [file, setFile] = useState(null);
    const [darkMode, setDarkMode] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        // Fetch documents from the API
        axios
            .get("/api/doc")
            .then((res) => {
                setDocuments(res.data.documents);
            })
            .catch((err) => {
                console.error(err);
                alert("Error fetching documents.");
            });
    }, []);
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const selectedDocument = documents.find(
            (doc) => doc.id === selectedDocumentId
        );

        const formData = new FormData();
        formData.append("document_id", selectedDocument?.id);
        formData.append("revision_type", revisionType);
        formData.append("description_of_changes", description);
        formData.append("file", file);

        axios
            .post("/api/revisions", formData)
            .then((res) => {
                alert("Revision submitted successfully.");
                console.log(res.data);
            })
            .catch((err) => {
                console.error(err);
                alert("Error submitting revision.");
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    return (
        <div className={`${darkMode ? "dark" : ""}`}>
            <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors px-6 py-10">
                <div className="max-w-3xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-400">
                            📝 Submit Document Revision
                        </h2>
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="text-sm px-3 py-1 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                        >
                            {darkMode ? "🌙 Dark" : "☀️ Light"}
                        </button>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 space-y-6"
                    >
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Select Document
                            </label>
                            <select
                                value={selectedDocumentId || ""}
                                onChange={(e) =>
                                    setSelectedDocumentId(
                                        parseInt(e.target.value)
                                    )
                                }
                                className="border rounded p-2 w-full"
                            >
                                <option value="">-- Select Document --</option>
                                {documents.map((doc) => (
                                    <option key={doc.id} value={doc.id}>
                                        {doc.title} ({doc.remarks_number})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Revision Type
                            </label>
                            <select
                                value={revisionType}
                                onChange={(e) =>
                                    setRevisionType(e.target.value)
                                }
                                className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600"
                                required
                            >
                                <option value="">-- Select Type --</option>
                                <option value="major">Major</option>
                                <option value="minor">Minor</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Description of Changes
                            </label>
                            <textarea
                                rows={3}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600"
                                required
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Upload New Version
                            </label>
                            <input
                                type="file"
                                onChange={(e) => setFile(e.target.files[0])}
                                className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600"
                                required
                            />
                        </div>

                        <div className="text-right">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`${
                                    isSubmitting
                                        ? "bg-gray-400"
                                        : "bg-blue-600 hover:bg-blue-700"
                                } text-white px-6 py-2 rounded-md font-medium`}
                            >
                                {isSubmitting
                                    ? "Uploading..."
                                    : "Submit Revision"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SubmitRevisionPage;
