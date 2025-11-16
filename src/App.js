import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Shop from "./components/Shop";
import Cart from "./components/Cart";
import Contact from "./components/Contact";
import About from "./components/About";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import BackToTop from "./components/BackToTop";

function App() {
  const [toast, setToast] = useState({ message: "", isOpen: false });

  const showToast = (message) => {
    setToast({ message, isOpen: true });
    setTimeout(() => setToast((prev) => ({ ...prev, isOpen: false })), 3000);
  };

  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop onAddToCart={showToast} />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <Toast
        message={toast.message}
        isOpen={toast.isOpen}
        onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
      />
      <BackToTop />
    </div>
  );
}

export default App;
