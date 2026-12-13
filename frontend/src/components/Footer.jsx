import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import pmLogoImg from '../assets/pmlogo.png';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Wave Divider */}
      <div className="footer-wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" fill="#f8f9fa">
          <path d="M0,0 C320,150 420,-30 720,30 C1020,90 1120,150 1440,30 L1440,0 L0,0 Z"></path>
        </svg>
      </div>

      <div className="container footer-content-wrapper">
        <div className="footer-top-action">
          <Link to="/lets-build" className="btn-book-call">Status &amp; Contact</Link>
        </div>

        <div className="footer-container">
          {/* Column 1: Brand & Contact */}
          <div className="footer-col brand-col">
            <div className="footer-logo-wrapper">
              <img src={pmLogoImg} alt="PathMakers Logo" className="footer-logo-img" />
              <div className="footer-logo-text">
                <strong>PATHMAKERS</strong>
                <span>TECH COLLABORATION</span>
              </div>
            </div>
            <p className="company-desc">
              An independent academic-era freelance technology collaboration and historical showcase of practical software development projects. No longer accepting new projects.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="c-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D13B6B" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </span>
                <p>Namakkal District,<br/>Tamil Nadu, India</p>
              </div>
              <div className="contact-item">
                <span className="c-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D13B6B" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </span>
                <p><a href="mailto:noreply.pathmakers@gmail.com">noreply.pathmakers@gmail.com</a></p>
              </div>
              <div className="contact-item">
                <span className="c-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D13B6B" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </span>
                <p><a href="tel:+919994830372">+91 9994830372</a></p>
              </div>
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div className="footer-col links-col">
            <h4>Quick Links</h4>
            <nav className="footer-nav" aria-label="Quick links">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/solutions">Solutions</Link>
              <Link to="/products">Products</Link>
              <Link to="/lets-build">Status &amp; Contact</Link>
            </nav>
          </div>

          {/* Column 3: Products */}
          <div className="footer-col links-col">
            <h4>Projects</h4>
            <nav className="footer-nav" aria-label="Projects">
              <Link to="/products/vidhai-erp">Vidhai ERP</Link>
              <Link to="/products">Project Showcase</Link>
            </nav>
          </div>

          {/* Column 4: Resources */}
          <div className="footer-col links-col">
            <h4>Architecture</h4>
            <nav className="footer-nav" aria-label="Solutions">
              <Link to="/solutions/custom-software">Custom Software</Link>
              <Link to="/solutions/web-applications">Web Applications</Link>
              <Link to="/solutions/mobile-apps">Mobile Apps</Link>
              <Link to="/solutions/business-automation">Business Automation</Link>
            </nav>
          </div>

          {/* Column 5: Contact & Status */}
          <div className="footer-col social-col">
            <h4>Connect &amp; Status</h4>
            <div className="footer-social">
              <a href="https://wa.me/919994830372?text=Hello%20PathMakers%2C%20I%20would%20like%20to%20inquire%20about%20a%20showcased%20project." target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="WhatsApp PathMakers">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
              <a href="tel:+919994830372" className="social-icon" aria-label="Call 9994830372">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </a>
              <a href="mailto:noreply.pathmakers@gmail.com" className="social-icon" aria-label="Email PathMakers">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </a>
            </div>
            <div className="footer-status-note">
              <strong>Current Status</strong>
              <p>Historical showcase of our academic-era freelance collaboration. Currently not accepting new projects.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Massive Text Section - Moved outside container for true full width */}
      <div className="footer-massive-text">
        Pathmakers
      </div>
      
      <div className="container footer-bottom">
        <div className="copyright">
          &copy; 2026 PathMakers. Independent Freelance Technology Collaboration.
        </div>
        <div className="footer-bottom-right">
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
          </div>
          <div className="footer-location">Tamil Nadu, India</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
