import React, { useState } from 'react';
import { Mail, MessageSquare } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    // TODO: Backend integration will be added
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 1000);
  };

  return (
    <section id="contacts" className="contact">
      <h2 className="section-title">contacts</h2>
      <div className="contact-content">
        <div className="contact-info">
          <p className="contact-description">
            I'm interested in freelance opportunities and exciting projects. 
            However, if you have other requests or questions, don't hesitate 
            to contact me.
          </p>
          <div className="contact-card">
            <h3 className="contact-card-title">Message me here</h3>
            <div className="contact-links">
              <a href="mailto:sravanth7762@gmail.com" className="contact-link">
                <Mail size={20} />
                <span>sravanth7762@gmail.com</span>
              </a>
              <a href="#" className="contact-link">
                <MessageSquare size={20} />
                <span>@sravanthvarri</span>
              </a>
            </div>
          </div>
        </div>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="form-textarea"
              rows="6"
              required
            ></textarea>
          </div>
          
          <button type="submit" className="btn submit-btn" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
          
          {status === 'success' && (
            <p className="success-message">Message sent successfully!</p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;