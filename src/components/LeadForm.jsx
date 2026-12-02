'use client';

import { useState } from 'react';
import styles from './LeadForm.module.css';
import { WhatsAppIcon } from './Icons';
import { sendWhatsAppMessage } from '@/lib/analytics';
import { getAllServices } from '@/lib/services';

export default function LeadForm({ defaultService = '', defaultLocation = '', title, subtitle }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: defaultService,
    location: defaultLocation,
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const services = getAllServices();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendWhatsAppMessage(formData);
    setSubmitted(true);
  };

  return (
    <div className={styles.formCard}>
      <div className={styles.formHeader}>
        <h3 className={styles.formTitle}>
          {title || 'Request Free Site Inspection'}
        </h3>
        <p className={styles.formSubtitle}>
          {subtitle || 'Get expert diagnosis and transparent estimate across Coimbatore & Pollachi.'}
        </p>
      </div>

      {submitted && (
        <div className={styles.successAlert}>
          ✓ Thank you! Opening WhatsApp to connect with our technical team directly.
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label htmlFor="lead-name" className={styles.label}>
            Full Name
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            required
            placeholder="e.g. Ramesh Kumar"
            className={styles.input}
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="lead-phone" className={styles.label}>
            Phone Number
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            required
            placeholder="e.g. 98765 43210"
            className={styles.input}
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="lead-service" className={styles.label}>
            Service Required
          </label>
          <select
            id="lead-service"
            name="service"
            className={styles.select}
            value={formData.service}
            onChange={handleChange}
          >
            <option value="">Select a Waterproofing Service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Other / General Inspection">Other / Not Sure</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="lead-location" className={styles.label}>
            Your Location / Area
          </label>
          <input
            id="lead-location"
            name="location"
            type="text"
            placeholder="e.g. Peelamedu, Pollachi, Udumalpet..."
            className={styles.input}
            value={formData.location}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="lead-message" className={styles.label}>
            Describe the Issue (Optional)
          </label>
          <textarea
            id="lead-message"
            name="message"
            placeholder="e.g. Water dripping from bathroom ceiling, roof terrace crack seepage..."
            className={styles.textarea}
            value={formData.message}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className={`btn btn-whatsapp btn-lg ${styles.submitBtn}`}>
          <WhatsAppIcon size={20} />
          <span>Send Enquiry via WhatsApp</span>
        </button>

        <p className={styles.privacyNote}>
          🔒 We respect your privacy. No spam. You will connect directly with our field waterproofing team.
        </p>
      </form>
    </div>
  );
}
