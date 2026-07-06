import React from 'react';
import WhatsAppIcon from '../assets/images/WP.png';
import './WhatsAppSticky.css';

const WhatsAppSticky = () => {
  return (
    <a 
      href="https://wa.me/919137083019" 
      target="_blank" 
      rel="noopener noreferrer"
      className="whatsapp-sticky"
    >
      <span className="whatsapp-text">Chat with us on WhatsApp!</span>
      <img 
        src={WhatsAppIcon} 
        alt="WhatsApp" 
        className="whatsapp-icon" 
      />
    </a>
  );
};

export default WhatsAppSticky;
