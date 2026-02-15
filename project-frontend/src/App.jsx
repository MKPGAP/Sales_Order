import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SalesOrder from './pages/SalesOrder';
import PrintOrder from './pages/PrintOrder';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/sales-order" element={<SalesOrder />} />
                <Route path="/sales-order/:id?" element={<SalesOrder />} />
                <Route path="/print-order/:id" element={<PrintOrder />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

