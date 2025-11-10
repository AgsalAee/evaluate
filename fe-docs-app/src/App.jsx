// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import "./App.css";

// function App() {
//     const [count, setCount] = useState(0);

//     return (
//         <>
//             <div>
//                 <a href="https://vite.dev" target="_blank">
//                     <img src={viteLogo} className="logo" alt="Vite logo" />
//                 </a>
//                 <a href="https://react.dev" target="_blank">
//                     <img
//                         src={reactLogo}
//                         className="logo react"
//                         alt="React logo"
//                     />
//                 </a>
//             </div>
//             <h1>Vite + React</h1>
//             <div className="card">
//                 <button onClick={() => setCount((count) => count + 1)}>
//                     count is {count}
//                 </button>
//                 <p>
//                     Edit <code>src/App.jsx</code> and save to test HMR
//                 </p>
//             </div>
//             <p className="read-the-docs">
//                 Click on the Vite and React logos to learn more
//             </p>
//         </>
//     );
// }

// export default App;

// src/pages/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DocumentsPage from "./pages/Documents";
import HistoryPage from "./pages/History";
import SubmitRevisionPage from "./pages/SubmitRevision";
// import AdminPage from "./Admin";
import Navbar from "./components/Navbar";

function App() {
    return (
        <Router>
            <div className="app">
                <Navbar />
                <Routes>
                    <Route path="/" element={<DocumentsPage />} />
                    <Route path="/history" element={<HistoryPage />} />
                    <Route
                        path="/submit-revision"
                        element={<SubmitRevisionPage />}
                    />
                    {/* <Route path="/admin" element={<AdminPage />} /> */}
                </Routes>
            </div>
        </Router>
    );
}

export default App;

// import "./App.css";
// import "./output.css";

// export default function App() {
//     return (
//         <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
//             <h1 className="text-4xl font-bold text-red-400">
//                 Tailwind is Working!
//             </h1>

//             <h1 className="text-red-400 bg-green-100 p-4 rounded">
//                 Tailwind is Working!
//             </h1>
//         </div>
//     );
// }
