import React, { useState } from "react";

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("❌ Please fill required fields");
      return;
    }

    console.log("Contact Form:", form);
    setStatus("✅ Message sent successfully!");

    setForm({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  return (
    <div className="text-center">
      {/* Header */}
      <header>
        <h1>My Mini Shop</h1>
        <hr />
      </header>

      {/* Page Title */}
      <section>
        <h2>Contact Us</h2>
        <p>Have questions or want to place an order? Get in touch!</p>
      </section>

      {/* Contact Form */}
      <section>
        <div className="justify-content-between">
         <form onSubmit={handleSubmit}>
          <p>
            <label>Name : </label>
            <input
            className="mx-5"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder=""
            />
          </p>

          <p>
            <label>Email :</label>
            <input
            className="mx-5"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </p>

          <p>
            <label>Phone :</label>
            <input
            className="mx-5"
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </p>

          <p>
            <label className="mx-5">Message :</label><br /><br />
            <textarea
              name="message"
              rows="5"
              cols="50"
              value={form.message}
              onChange={handleChange}
            />
          </p>

          <button type="submit" className="btn btn-light ">Send Message</button>
        </form>

        </div>
       
        <p>{status}</p>
      </section>

      <hr />

      {/* Footer */}
      <footer>
        <p>📞 Phone: 0300-0000000</p>
        <p>📧 Email: support@minishop.com</p>
        <p>© 2026 My Mini Shop</p>
      </footer>
    </div>
  );
};

export default ContactPage;
