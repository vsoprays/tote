import React, { useState, useRef } from "react";

// Replace the IDs below with your EmailJS values or call emailjs.sendForm with your service/template
// See notes below after the component for instructions.

export default function CustomRequestForm() {
  const formRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    colors: "",
    size: "Medium",
    customSize: "",
    type: "Plain",
    quantity: 1,
    budget: "",
    // design requirements removed
    address: "",
    notes: "",
  });
  // image upload removed per request
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(null);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!form.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email.";
    if (!form.colors.trim()) e.colors = "Tell us color preferences.";
    if (!form.type) e.type = "Please choose a bag type.";
    if (!form.quantity || form.quantity < 1)
      e.quantity = "Enter a valid quantity.";
    // design requirements removed — no validation required
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // image upload removed — no file handling

  async function handleSubmit(e) {
    e.preventDefault();
    setSuccess(null);
    const eobj = validate();
    setErrors(eobj);
    if (Object.keys(eobj).length) return;

    setSending(true);

    // Build FormData for Formspree
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("email", form.email);
    fd.append("phone", form.phone || "—");
    fd.append("colors", form.colors);
    fd.append(
      "size",
      form.size === "Custom" ? form.customSize || "Custom" : form.size
    );
    fd.append("type", form.type);
    fd.append("quantity", String(form.quantity));
    fd.append("budget", form.budget || "—");
    // design requirements removed — not appending design fields
    fd.append("address", form.address || "—");
    fd.append("notes", form.notes || "—");

    // Add helpful Formspree control fields
    fd.append("_subject", "New Tote Bag Custom Order Request");
    // include your email as CC — Formspree supports _cc for paid plans; it may be ignored otherwise
    fd.append("_cc", "busayoijaola2@gmail.com");
    // Also include explicit _to field (some Formspree plans support direct delivery to this address)
    fd.append("_to", "busayoijaola2@gmail.com");
    // allow Formspree to reply to the user
    fd.append("_replyto", form.email || "");

    // file upload removed — not appending files to Formspree

    try {
      const ENDPOINT = "https://formspree.io/f/xwpareoo"; // user-provided endpoint
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: fd,
        headers: {
          // Ask for JSON response so we can show useful errors
          Accept: "application/json",
        },
      });

      if (!res.ok) {
        // Try to parse JSON error message from Formspree
        let body = null;
        try {
          body = await res.json();
        } catch (e) {
          body = await res.text().catch(() => null);
        }
        console.error("Formspree error", res.status, body);
        const serverMsg =
          body && body.error ? body.error : JSON.stringify(body);
        setErrors((prev) => ({
          ...prev,
          submit: `Submission failed (${res.status}): ${serverMsg}`,
        }));
        setSending(false);
        return;
      }

      setSuccess({
        title: "Request sent",
        message:
          "Thanks — your request has been sent! We’ll respond to you within 24 hours.",
      });
      setForm({
        name: "",
        email: "",
        phone: "",
        colors: "",
        size: "Medium",
        customSize: "",
        type: "Plain",
        quantity: 1,
        budget: "",
        designType: "Description",
        designText: "",
        address: "",
        notes: "",
      });
      // file state removed
      setErrors({});
    } catch (err) {
      console.error("Send error", err);
      setErrors((prev) => ({
        ...prev,
        submit:
          "There was a problem sending your request. Please try again later.",
      }));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="custom-request-card" aria-live="polite">
      <div className="card-header">
        <h3>Send Us Your Requirements ✨</h3>
        <p className="muted">
          Tell us exactly what you want, and we’ll create the perfect tote bag
          for you.
        </p>
      </div>

      {success ? (
        <div className="success-box">
          <h4>{success.title}</h4>
          <p>{success.message}</p>
        </div>
      ) : (
        <form
          ref={formRef}
          className="ttb-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="row">
            <label>
              <span className="field-label">Full Name </span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
                aria-invalid={!!errors.name}
              />
              {errors.name && <div className="field-error">{errors.name}</div>}
            </label>

            <label>
              <span className="field-label">Email </span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <div className="field-error">{errors.email}</div>
              )}
            </label>
          </div>

          <div className="row">
            <label>
              <span className="field-label">Phone</span>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone"
              />
            </label>

            <label>
              <span className="field-label">Tote Bag Color(s) </span>
              <input
                name="colors"
                value={form.colors}
                onChange={handleChange}
                placeholder="Dusty rose, natural canvas"
                aria-invalid={!!errors.colors}
              />
              {errors.colors && (
                <div className="field-error">{errors.colors}</div>
              )}
            </label>
          </div>

          <div className="row">
            <label>
              <span className="field-label">Size Preference</span>
              <select name="size" value={form.size} onChange={handleChange}>
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
                <option value="Custom">Custom</option>
              </select>
            </label>

            {form.size === "Custom" ? (
              <label>
                <span className="field-label">Custom Size</span>
                <input
                  name="customSize"
                  value={form.customSize}
                  onChange={handleChange}
                  placeholder="e.g. 40cm x 35cm"
                />
              </label>
            ) : (
              <label>
                <span className="field-label">Bag Type *</span>
                <select name="type" value={form.type} onChange={handleChange}>
                  <option>Plain</option>
                  <option>Printed</option>
                  <option>Customized</option>
                  <option>Branded</option>
                  <option>Bulk Order</option>
                </select>
                {errors.type && (
                  <div className="field-error">{errors.type}</div>
                )}
              </label>
            )}
          </div>

          <div className="row">
            <label>
              <span className="field-label">Quantity *</span>
              <input
                name="quantity"
                type="number"
                min="1"
                value={form.quantity}
                onChange={handleChange}
              />
              {errors.quantity && (
                <div className="field-error">{errors.quantity}</div>
              )}
            </label>

            <label>
              <span className="field-label">Budget</span>
              <input
                name="budget"
                value={form.budget}
                onChange={handleChange}
                placeholder="₦10,000 - ₦20,000"
              />
            </label>
          </div>

          {/* Design requirements removed per user request */}

          <label>
            <span className="field-label">Delivery Address</span>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Street, City, State, ZIP"
            />
          </label>

          <label>
            <span className="field-label">Additional Notes</span>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Any other details (deadline, packaging, etc.)"
            />
          </label>

          {errors.submit && <div className="field-error">{errors.submit}</div>}

          <div className="form-actions">
            <button type="submit" className="btn large" disabled={sending}>
              {sending ? "Sending…" : "Send Request"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

/*
Usage:
- Install EmailJS SDK: `npm install emailjs-com`
- Replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_USER_ID with your EmailJS values above
- Add <CustomRequestForm /> to a page (e.g. in `App.js`) and optionally style further.

If you prefer Formspree instead of EmailJS, change the submit handler to POST the form data to the Formspree endpoint.
*/
