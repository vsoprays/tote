import React from "react";
import "./components.css";
import CustomRequestForm from "./CustomRequestForm";

export default function Contact() {
  return (
    <main className="page-container">
      <h1 className="page-title">Contact</h1>
      <p>
        If you have questions, send us a message on WhatsApp or email{" "}
        <strong>busayoijaola2@gmail.com</strong>.
      </p>
      <div className="contact-actions">
        <a
          className="btn"
          href="https://api.whatsapp.com/send?phone=+2347073479071&text=Hi%20TouchToteB%20I%20have%20a%20question"
          target="_blank"
          rel="noopener noreferrer"
        >
          Message us on WhatsApp
        </a>
      </div>
      <CustomRequestForm />
    </main>
  );
}
