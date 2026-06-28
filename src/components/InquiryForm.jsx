import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

export default function InquiryForm({ defaultProduct = '', onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    phone: '',
    email: '',
    requirement: defaultProduct || 'Neck Ties',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    if (defaultProduct) {
      setFormData(prev => ({ ...prev, requirement: defaultProduct }));
    }
  }, [defaultProduct]);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Contact Name is required';
    if (!formData.organization.trim()) tempErrors.organization = 'School or Organization name is required';
    
    // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) {
      tempErrors.phone = 'Please enter a valid 10-digit Indian phone number';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) tempErrors.message = 'Please specify your volume and specifications';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API Submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      organization: '',
      phone: '',
      email: '',
      requirement: 'Neck Ties',
      message: ''
    });
    setSubmitSuccess(false);
    setErrors({});
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hello TieBazaar,\n\nI am interested in placing a bulk order:\n- *Name*: ${formData.name}\n- *Institution*: ${formData.organization}\n- *Phone*: ${formData.phone}\n- *Product*: ${formData.requirement}\n- *Message*: ${formData.message}`
    );
    window.open(`https://wa.me/919761844652?text=${text}`, '_blank');
  };

  if (submitSuccess) {
    return (
      <div className="inquiry-form-card animate-fade-in" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
        <CheckCircle2 size={72} color="#C5A880" style={{ margin: '0 auto 1.5rem', display: 'block' }} />
        <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Inquiry Submitted Successfully!</h3>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 2rem' }}>
          Thank you for choosing TieBazaar.com. Our institutional sales team will review your requirements for <strong>{formData.requirement}</strong> and contact you with a quotation within 24 hours.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={handleWhatsAppRedirect} className="btn btn-whatsapp">
            Connect via WhatsApp Now
          </button>
          <button onClick={resetForm} className="btn btn-secondary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <RefreshCw size={16} />
            <span>Send Another Inquiry</span>
          </button>
          {onCancel && (
            <button onClick={onCancel} className="btn btn-dark">
              Close Window
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="inquiry-form-card">
      <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--accent-gold)', paddingBottom: '0.5rem' }}>
        Institutional Inquiry Form
      </h3>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>
        For bulk pricing, customizations, fabric selections, and sampling requests, please submit the form below.
      </p>

      <div className="form-group-row">
        {/* Name */}
        <div className="form-group">
          <label className="form-label">Contact Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Rajesh Kumar"
            className="form-input"
          />
          {errors.name && <span className="form-error"><AlertCircle size={12} style={{ display: 'inline', marginRight: '4px' }} />{errors.name}</span>}
        </div>

        {/* Institution / School */}
        <div className="form-group">
          <label className="form-label">School/Organization *</label>
          <input
            type="text"
            name="organization"
            value={formData.organization}
            onChange={handleChange}
            placeholder="e.g. St. Xavier's Academy"
            className="form-input"
          />
          {errors.organization && <span className="form-error"><AlertCircle size={12} style={{ display: 'inline', marginRight: '4px' }} />{errors.organization}</span>}
        </div>
      </div>

      <div className="form-group-row">
        {/* Phone */}
        <div className="form-group">
          <label className="form-label">Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. 9876543210"
            className="form-input"
          />
          {errors.phone && <span className="form-error"><AlertCircle size={12} style={{ display: 'inline', marginRight: '4px' }} />{errors.phone}</span>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. purchase@school.com"
            className="form-input"
          />
          {errors.email && <span className="form-error"><AlertCircle size={12} style={{ display: 'inline', marginRight: '4px' }} />{errors.email}</span>}
        </div>
      </div>

      {/* Product Requirement Dropdown */}
      <div className="form-group">
        <label className="form-label">Product Requirement *</label>
        <select
          name="requirement"
          value={formData.requirement}
          onChange={handleChange}
          className="form-select"
        >
          <option value="Neck Ties">Neck Ties</option>
          <option value="Bow Ties">Bow Ties</option>
          <option value="School Uniforms">School Uniforms</option>
          <option value="School Belts">School Belts</option>
          <option value="School Socks">School Socks</option>
          <option value="Pocket Squares">Pocket Squares</option>
        </select>
      </div>

      {/* Message */}
      <div className="form-group">
        <label className="form-label">Message / Order Details *</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Please state expected quantity, size ranges, specific colors, logo requirements, and deadline..."
          className="form-textarea"
        />
        {errors.message && <span className="form-error"><AlertCircle size={12} style={{ display: 'inline', marginRight: '4px' }} />{errors.message}</span>}
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-gold"
          style={{ flexGrow: 1, display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}
        >
          {isSubmitting ? (
            <span>Processing...</span>
          ) : (
            <>
              <Send size={18} />
              <span>Submit Inquiry Request</span>
            </>
          )}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-dark">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
