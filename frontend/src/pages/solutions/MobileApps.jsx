import React from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../../hooks/useSEO';
import './SolutionDetail.css';

const MobileApps = () => {
  useSEO({
    title: 'Mobile Applications & Engineering Showcase — PathMakers',
    description:
      'Explore mobile application design and cross-platform development patterns from the PathMakers independent freelance technology collaboration.',
    canonical: 'https://pathmakerstech.in/solutions/mobile-apps',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://pathmakerstech.in/solutions/mobile-apps#webpage',
      url: 'https://pathmakerstech.in/solutions/mobile-apps',
      name: 'Mobile Application Architecture — PathMakers',
      description:
        'Mobile application architecture and cross-platform development showcase from the PathMakers freelance collaboration.',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pathmakerstech.in/' },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://pathmakerstech.in/solutions' },
          { '@type': 'ListItem', position: 3, name: 'Mobile Apps', item: 'https://pathmakerstech.in/solutions/mobile-apps' },
        ],
      },
      isPartOf: { '@id': 'https://pathmakerstech.in/#website' },
    },
  });

  return (
    <main className="solution-detail-page">
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <ol className="breadcrumb-list">
          <li><Link to="/">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link to="/solutions">Solutions</Link></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">Mobile Apps</li>
        </ol>
      </nav>

      <section className="sd-hero">
        <div className="sd-hero-content">
          <div className="sd-eyebrow">PROJECT ARCHITECTURE — MOBILE APPS</div>
          <h1 className="sd-title">
            Mobile Applications<br />
            <span className="sd-highlight">Designed Around Users.</span>
          </h1>
          <p className="sd-desc">
            Developed as part of the PathMakers freelance collaboration, our mobile engineering
            work focused on intuitive usability on Android and iOS devices — connecting users
            cleanly with daily workflows and real-time updates.
          </p>
          <div className="sd-cta-row">
            <Link to="/products" className="sd-btn-primary">Explore Project Showcase →</Link>
            <Link to="/solutions" className="sd-btn-secondary">All Approaches</Link>
          </div>
        </div>
      </section>

      <section className="sd-section">
        <div className="sd-section-inner">
          <h2 className="sd-section-title">Practical Mobile App Development</h2>
          <p className="sd-section-text">
            Building purposeful mobile software meant designing interfaces around what users
            actually need to complete on the move — avoiding clutter, ensuring fast response times,
            and integrating smoothly with backend APIs.
          </p>
        </div>
      </section>

      <section className="sd-section sd-alt-bg">
        <div className="sd-section-inner">
          <h2 className="sd-section-title">Mobile Use Cases Explored</h2>
          <div className="sd-grid">
            {[
              { title: 'User-Facing Companion Apps', desc: 'Mobile interfaces allowing users to view schedules, updates, and account records easily.' },
              { title: 'Field Operations Tools', desc: 'Mobile utilities for task check-ins, field reporting, and real-time status updates.' },
              { title: 'Internal Team Utilities', desc: 'Apps connecting staff with operational workflows and alerts on the go.' },
              { title: 'Notification-Driven Workflows', desc: 'Push alerts and real-time messaging integrations keeping stakeholders informed.' },
              { title: 'Service & Booking Flows', desc: 'Structured interfaces for managing appointments, requests, and follow-ups.' },
              { title: 'Cross-Platform Codebases', desc: 'Shared mobile architectures targeting both Android and iOS efficiently.' },
            ].map((item, i) => (
              <div className="sd-card" key={i}>
                <h3 className="sd-card-title">{item.title}</h3>
                <p className="sd-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sd-section">
        <div className="sd-section-inner">
          <h2 className="sd-section-title">Engineering Focus Areas</h2>
          <ul className="sd-list">
            <li>Usability first — designing navigation around real user habits.</li>
            <li>Consistent performance across Android and iOS platforms.</li>
            <li>Resilient data handling for variable mobile network conditions.</li>
            <li>Secure API authentication and backend synchronization.</li>
            <li>Clear testing and deployment practices across device sizes.</li>
          </ul>
        </div>
      </section>

      <section className="sd-cta-section">
        <h2 className="sd-cta-title">Explore Completed Projects</h2>
        <p className="sd-cta-desc">
          Browse the showcased software implementations from the PathMakers collaboration.
        </p>
        <div className="sd-cta-row" style={{ justifyContent: 'center' }}>
          <Link to="/products" className="sd-btn-primary">Explore Projects →</Link>
          <Link to="/lets-build" className="sd-btn-secondary">Status &amp; Contact</Link>
        </div>
      </section>
    </main>
  );
};

export default MobileApps;
