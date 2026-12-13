import React from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import './LetsBuild.css';

const LetsBuild = () => {
  useSEO({
    title: 'Status & Contact | PathMakers — Historical Freelance Project Showcase',
    description:
      'PathMakers is maintained as a historical showcase of projects developed through an independent freelance technology collaboration during our academic years. No longer accepting new projects.',
    canonical: 'https://pathmakerstech.in/lets-build',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      '@id': 'https://pathmakerstech.in/lets-build#webpage',
      url: 'https://pathmakerstech.in/lets-build',
      name: 'Status & Contact — PathMakers',
      description:
        'Current historical status, disclaimer, and general contact details for the PathMakers independent freelance software project showcase.',
      isPartOf: { '@id': 'https://pathmakerstech.in/#website' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pathmakerstech.in/' },
          { '@type': 'ListItem', position: 2, name: 'Status & Contact', item: 'https://pathmakerstech.in/lets-build' },
        ],
      },
    },
  });

  return (
    <main className="lets-build-page">
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <ol className="breadcrumb-list">
          <li><Link to="/">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">Status &amp; Contact</li>
        </ol>
      </nav>

      <section className="lb-hero">
        <div className="lb-hero-inner">
          <div className="lb-eyebrow">HISTORICAL STATUS &amp; CONTACT</div>
          <h1 className="lb-title">
            PathMakers<br />
            <span className="lb-highlight">Project Showcase &amp; Status.</span>
          </h1>
          <p className="lb-desc">
            PathMakers originated as an independent freelance technology collaboration during our
            academic years. This website serves as a historical showcase of practical software
            projects developed during that collaboration.
          </p>
          <p className="status-micro-note status-micro-note--light" style={{ display: 'flex', marginTop: '14px' }}>
            Currently not accepting new projects.
          </p>
        </div>
      </section>

      <section className="lb-form-section">
        <div className="lb-form-wrapper">
          {/* Left Column: Current Status & Disclaimer */}
          <div className="lb-form-left">
            <div className="lb-status-card">
              <div className="lb-status-badge">Initiative Status</div>
              <h2 className="lb-form-title">Current Status</h2>
              <p className="lb-status-lead">
                PathMakers is maintained as a historical showcase of projects developed through an
                independent freelance collaboration during our academic years. The initiative is no
                longer actively accepting new development projects.
              </p>
            </div>

            <div className="lb-notice-card" role="note" aria-label="Important Historical Notice">
              <h3 className="lb-notice-title">Important Notice</h3>
              <p className="lb-notice-text">
                IMPORTANT NOTICE: PathMakers originated as an independent freelance technology
                collaboration during our academic years, focused on practical learning through
                real-world software development projects. It was not established as an incorporated
                company or registered business entity.
              </p>
            </div>

            <div className="lb-info-card">
              <h3 className="lb-info-title">What You Can Explore Here</h3>
              <ol className="lb-steps">
                <li>
                  <span className="lb-step-num">01</span>
                  <div>
                    <strong>Completed Project Showcases</strong>
                    <p>Review implementations including Vidhai ERP, Insurance CRM (Twinsure), and FeatherLMS.</p>
                  </div>
                </li>
                <li>
                  <span className="lb-step-num">02</span>
                  <div>
                    <strong>Architecture &amp; Engineering Notes</strong>
                    <p>Explore the workflows, system design patterns, and practical technology stacks used.</p>
                  </div>
                </li>
                <li>
                  <span className="lb-step-num">03</span>
                  <div>
                    <strong>Existing Application Inquiries</strong>
                    <p>Reach out regarding existing showcased applications or historical project records via the listed contact details.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>

          {/* Right Column: General Contact Details */}
          <div className="lb-form-right">
            <div className="lb-contact-card">
              <h3 className="lb-contact-title">General Contact Information</h3>
              <ul className="lb-contact-list">
                <li className="lb-contact-item">
                  <div className="lb-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <strong>Phone (Call)</strong>
                    <a href="tel:+919994830372">+91 9994830372</a>
                  </div>
                </li>

                <li className="lb-contact-item">
                  <div className="lb-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <strong>WhatsApp</strong>
                    <a
                      href="https://wa.me/919994830372?text=Hello%20PathMakers%2C%20I%20would%20like%20to%20inquire%20about%20a%20showcased%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      +91 9994830372
                    </a>
                  </div>
                </li>

                <li className="lb-contact-item">
                  <div className="lb-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:noreply.pathmakers@gmail.com">noreply.pathmakers@gmail.com</a>
                  </div>
                </li>

                <li className="lb-contact-item">
                  <div className="lb-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <strong>Region</strong>
                    <address className="lb-address">
                      PathMakers — Independent Freelance Collaboration<br />
                      Namakkal District, Tamil Nadu, India
                    </address>
                  </div>
                </li>
              </ul>
            </div>

            <div className="lb-contact-note">
              Please note: This contact channel is provided solely for general inquiries regarding
              existing showcased software or historical information. New custom development
              requests are not being accepted.
            </div>
          </div>
        </div>
      </section>

      {/* Explore Showcased Projects & Architecture */}
      <section className="lb-explore-section">
        <h2 className="lb-explore-title">Explore Showcased Projects &amp; Solutions</h2>
        <p className="lb-explore-desc">
          Browse the practical software systems and architecture domains explored during the
          collaboration.
        </p>
        <div className="lb-explore-links">
          <Link to="/products/vidhai-erp" className="lb-explore-card">
            <strong>Vidhai ERP (School Software)</strong>
            <span>Explore the school ERP showcase and live application →</span>
          </Link>
          <Link to="/products" className="lb-explore-card">
            <strong>All Showcased Projects</strong>
            <span>View Vidhai ERP, Insurance CRM, and FeatherLMS details →</span>
          </Link>
          <Link to="/solutions/custom-software" className="lb-explore-card">
            <strong>Custom Software Architecture</strong>
            <span>Tailored systems built around real operational workflows →</span>
          </Link>
          <Link to="/solutions/web-applications" className="lb-explore-card">
            <strong>Web Applications</strong>
            <span>Browser-based portals, dashboards, and management tools →</span>
          </Link>
          <Link to="/solutions/mobile-apps" className="lb-explore-card">
            <strong>Mobile Applications</strong>
            <span>Cross-platform mobile apps for Android and iOS workflows →</span>
          </Link>
          <Link to="/solutions/business-automation" className="lb-explore-card">
            <strong>Business Process Automation</strong>
            <span>Automated workflows and reduced manual data handling →</span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default LetsBuild;
