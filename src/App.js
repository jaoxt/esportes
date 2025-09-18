import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import ComoFunciona from "./pages/ComoFunciona";
import Competicoes from "./pages/Competicoes";
import Times from "./pages/Times";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/como-funciona" element={<ComoFunciona />} />
            <Route path="/competicoes" element={<Competicoes />} />
            <Route path="/times" element={<Times />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
