import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await axios.post('http://localhost:5000/api/contact', { email });
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3500);
    } catch (err) {
      console.error('Form error:', err);
      setStatus('error');
    }
  };

  return (
    <section className="cta-banner" id="contact">
      <div className="cta-bg">
        <img src="assets/images/hero_bg.jpg" alt="" loading="lazy" />
        <div className="cta-overlay"></div>
      </div>
      <div className="container cta-content">
        <p className="section-eyebrow light">Ready to Begin?</p>
        <h2 className="cta-title">Let's Build Your<br /><em>Dream Space</em></h2>
        <p className="cta-body">Schedule a free 30-minute discovery call with our lead designer and take the first step toward your dream home.</p>
        <form className="cta-form" onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Your email address" 
            className="cta-input" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <button 
            type="submit" 
            className="btn btn-primary"
            style={status === 'success' ? { background: '#4caf50', borderColor: '#4caf50' } : {}}
            disabled={status === 'sending'}
          >
            {status === 'idle' && 'Book Free Call'}
            {status === 'sending' && 'Sending...'}
            {status === 'success' && 'Request Sent ✓'}
            {status === 'error' && 'Failed! Try again'}
          </button>
        </form>
        <p className="cta-note">No commitment. Just a conversation about your vision.</p>
      </div>
    </section>
  );
};

export default Contact;
