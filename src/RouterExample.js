import React from "react";
import { BrowserRouter, HashRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
    return <h2>🏠 Home Page</h2>;
}

function About() {
    return <h2>ℹ️ About Page</h2>;
}

function Contact() {
    return <h2>📞 Contact Page</h2>;
}

function RouterExample() {
    return (
        <BrowserRouter>
            <div style={{ textAlign: "center", marginTop: 40 }}>
                <h1>React Router Example</h1>
                <nav style={{ marginBottom: 20 }}>
                    <Link to="/" style={{ margin: "0 10px" }}>Home</Link>
                    <Link to="/about" style={{ margin: "0 10px" }}>About</Link>
                    <Link to="/contact" style={{ margin: "0 10px" }}>Contact</Link>
                </nav>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>

                <hr/>
            </div>
        </BrowserRouter>
    );
}

export default RouterExample;