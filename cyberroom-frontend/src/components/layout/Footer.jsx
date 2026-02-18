import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import './Footer.css'

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>CyberRoom</h3>
            <p>Компьютерный клуб</p>
          </div>

          <div className="footer-section">
            <h4>Контакты</h4>
            <div className="contact-info">
              <div className="contact-item">
                <Phone size={18} />
                <span>+7 (930) 330-90-22</span>
              </div>
              <div className="contact-item">
                <Mail size={18} />
                <span>info@cyberroom.com</span>
              </div>
              <div className="contact-item">
                <MapPin size={18} />
                <span>г. Александров, ул. Свердлова д. 2</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4>Режим работы</h4>
            <p>Круглосуточно. Без выходных.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 CyberRoom. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}