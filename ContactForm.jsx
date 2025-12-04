import React, { useState } from "react";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill all required fields");
      return;
    }
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email");
      return;
    }
    console.log(form); // mock API
    alert("Message sent successfully!");
    setForm({ name: "", email: "", phone: "", company: "", message: "" });
    setError("");
  };

  return (
    <section className="container py-5" id="contact">
      <h2 className="mb-4">Let’s Talk</h2>
      <form onSubmit={handleSubmit}>
        {error && <div className="text-danger mb-3 shake">{error}</div>}
        <div className="mb-3">
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Name *"
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Email *"
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            name="phone"
            className="form-control"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            name="company"
            className="form-control"
            placeholder="Company"
            value={form.company}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <textarea
            name="message"
            className="form-control"
            placeholder="Message *"
            rows="4"
            value={form.message}
            onChange={handleChange}
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary btn-custom">
          Submit
        </button>
      </form>
    </section>
  );
};

export default ContactForm;
