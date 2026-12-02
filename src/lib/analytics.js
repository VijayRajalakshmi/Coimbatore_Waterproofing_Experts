import { business } from '@/data/business.js';

export function trackPhoneClick(locationLabel = 'header') {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'phone_click',
      click_location: locationLabel,
      phone_number: business.phoneRaw,
    });
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'phone_call', {
        event_category: 'engagement',
        event_label: locationLabel,
      });
    }
  }
}

export function trackWhatsAppClick(locationLabel = 'floating_button', serviceContext = '') {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'whatsapp_click',
      click_location: locationLabel,
      service_context: serviceContext,
    });
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: `${business.googleAdsId}/${business.googleAdsConversionLabel}`,
        value: 1.0,
        currency: 'INR',
      });
      window.gtag('event', 'whatsapp_chat', {
        event_category: 'lead',
        event_label: locationLabel,
      });
    }
  }
}

export function sendWhatsAppMessage({ name, phone, service, location, message }) {
  trackWhatsAppClick('enquiry_form', service || 'General Enquiry');

  const lines = [
    'New Waterproofing Enquiry',
    '----------------------------------------',
    `Name     : ${name || 'Not provided'}`,
    phone ? `Phone    : ${phone}` : '',
    service ? `Service  : ${service}` : '',
    location ? `Location : ${location}` : '',
    message ? `Message  : ${message}` : '',
    '----------------------------------------',
  ].filter((line) => line !== null && line !== undefined && line !== '');

  const text = lines.join('\n');
  const url = `https://wa.me/918489468823?text=${encodeURIComponent(text)}`;

  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
