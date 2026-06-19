import React, { useState, useRef } from 'react';
import { Mail } from 'lucide-react';

const ContactForm = () => {
  // Controlled components using useState
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // Uncontrolled component using useRef (for a file input attachment)
  const fileInputRef = useRef(null);

  const validateForm = () => {
    let formErrors = {};
    if (!formData.name.trim()) formErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      formErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      formErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) formErrors.message = 'Message is required';
    
    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Form is valid
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      if (fileInputRef.current) {
         fileInputRef.current.value = '';
      }
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left' }}>
      <h3 className="text-2xl font-bold mb-6 text-center">Send a Message</h3>
      
      {success && (
        <div style={{ padding: '1rem', marginBottom: '1rem', background: 'rgba(0,255,0,0.1)', color: 'lightgreen', borderRadius: '8px', textAlign: 'center' }}>
          Message sent successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div>
          <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name} 
            onChange={handleChange}
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }}
          />
          {errors.name && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.name}</span>}
        </div>

        <div>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange}
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }}
          />
          {errors.email && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.email}</span>}
        </div>

        <div>
          <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Message</label>
          <textarea 
            id="message" 
            name="message" 
            rows="4" 
            value={formData.message} 
            onChange={handleChange}
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }}
          />
          {errors.message && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.message}</span>}
        </div>

        <div>
          <label htmlFor="attachment" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Attachment (Uncontrolled)</label>
          <input 
            type="file" 
            id="attachment" 
            ref={fileInputRef}
            style={{ width: '100%', color: 'var(--text-secondary)' }}
          />
        </div>

        <button type="submit" className="glass-btn primary" style={{ marginTop: '1rem', justifyContent: 'center' }}>
          <Mail size={20} style={{ marginRight: '0.5rem' }}/> Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
