import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const response = await fetch('http://localhost:8000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(form)
      });
      if (!response.ok) {
        throw new Error('Failed to send message');
      }
      setSuccess('Message sent! We will get back to you soon.');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setError('Failed to send message. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3">
      {success && <div className="alert alert-success text-center">{success}</div>}
      {error && <div className="alert alert-danger text-center">{error}</div>}
      <div className="mb-3 input-group">
        <span className="input-group-text bg-white"><i className="bi bi-person"></i></span>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="form-control"
        />
      </div>
      <div className="mb-3 input-group">
        <span className="input-group-text bg-white"><i className="bi bi-envelope"></i></span>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Your Email"
          type="email"
          required
          className="form-control"
        />
      </div>
      <div className="mb-4 input-group">
        <span className="input-group-text bg-white"><i className="bi bi-chat-dots"></i></span>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Your Message"
          required
          className="form-control"
          rows={4}
        />
      </div>
      <button
        type="submit"
        className="btn btn-primary btn-lg w-100 rounded-pill"
      >
        <i className="bi bi-send me-2"></i>Send Message
      </button>
    </form>
  );
}

export default Contact;