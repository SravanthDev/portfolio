import React from 'react';
import './Quote.css';

const Quote = () => {
  return (
    <section className="quote-section">
      <div className="quote-container">
        <div className="quote-mark quote-mark-left">“</div>
        <blockquote className="quote-text">
          The only way to do great work is to love what you do. Keep learning, keep building, keep innovating.
        </blockquote>
        <div className="quote-mark quote-mark-right">”</div>
        <cite className="quote-author">- Steve Jobs</cite>
      </div>
    </section>
  );
};

export default Quote;