import React, { useState } from "react";
import { Link } from "react-router-dom";

const NavbarComponent = ({ user }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="bg-gray-300 border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo / Brand */}
                    <div className="flex items-center">
                        <span className="text-lg font-semibold text-gray-900">
                            Controlled Document Management
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex md:items-center md:space-x-6">
                        <Link to="/" className="text-black hover:text-blue-600">
                            Documents
                        </Link>
                        <Link
                            to="/submit-revision"
                            className="text-black hover:text-blue-600"
                        >
                            Submit Revision
                        </Link>
                        <Link
                            to="/history"
                            className="text-black hover:text-blue-600"
                        >
                            History
                        </Link>
                        <Link
                            to="/admin"
                            className="text-black hover:text-blue-600"
                        >
                            Admin
                        </Link>
                        <span className="text-gray-500 ml-4">
                            Welcome, {user?.name || "Admin"}
                        </span>
                        <button className="ml-2 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm">
                            Super Admin
                        </button>
                        <button className="ml-2 bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 text-sm">
                            Logout
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="text-gray-600 hover:text-gray-900 focus:outline-none"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                {mobileMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden px-4 pb-3 pt-2 space-y-2 bg-white border-t border-gray-200">
                    <Link
                        to="/"
                        className="block text-gray-700 hover:text-blue-600"
                    >
                        Documents
                    </Link>
                    <Link
                        to="/submit-revision"
                        className="block text-gray-700 hover:text-blue-600"
                    >
                        Submit Revision
                    </Link>
                    <Link
                        to="/history"
                        className="block text-gray-700 hover:text-blue-600"
                    >
                        History
                    </Link>
                    <Link
                        to="/admin"
                        className="block text-gray-700 hover:text-blue-600"
                    >
                        Admin
                    </Link>
                    <div className="text-sm text-gray-500 pt-2">
                        Welcome, {user?.name || "Admin"}
                    </div>
                    <button className="w-full bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 text-sm mt-2">
                        Super Admin
                    </button>
                    <button className="w-full bg-gray-500 text-white px-3 py-2 rounded hover:bg-gray-600 text-sm mt-2">
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
};

export default NavbarComponent;
