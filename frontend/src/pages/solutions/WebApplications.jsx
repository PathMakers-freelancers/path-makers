import React from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../../hooks/useSEO';
import './SolutionDetail.css';

const WebApplications = () => {
  useSEO({
    title: 'Web Applications Architecture & Showcase — PathMakers',
    description:
      'Explore custom web application architectures built as part of the PathMakers freelance collaboration, including portals, dashboards, and management platforms.',
    canonical: 'https://pathmakerstech.in/solutions/web-applications',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://pathmakerstech.in/solutions/web-applications#webpage',
      url: 'https://pathmakerstech.in/solutions/web-applications',
      name: 'Web Application Showcase — PathMakers',
      description:
        'Web application design and implementation patterns from the PathMakers independent freelance collaboration.',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pathmakerstech.in/' },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://pathmakerstech.in/solutions' },
          { '@type': 'ListItem', position: 3, name: 'Web Applications', item: 'https://pathmakerstech.in/solutions/web-applications' },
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
          <li aria-current="page">Web Applications</li>
        </ol>
      </nav>

      <section className="sd-hero">
        <div className="sd-hero-content">
          <div className="sd-eyebrow">PROJECT ARCHITECTURE — WEB APPLICATIONS</div>
          <h1 className="sd-title">
            Web Applications<br />
            <span className="sd-highlight">Built for Real Workflows.</span>
          </h1>
          <p className="sd-desc">
            Developed as part of the PathMakers freelance collaboration, our web application
            projects focused on speed, responsive layouts, and clean browser-based interfaces —
            from management portals to structured operational dashboards.
          </p>
          <div className="sd-cta-row">
            <Link to="/products" className="sd-btn-primary">Explore Project Showcase →</Link>
            <Link to="/solutions" className="sd-btn-secondary">All Approaches</Link>
          </div>
        </div>
      </section>

      <section className="sd-section">
        <div className="sd-section-inner">
          <h2 className="sd-section-title">Practical Web Application Engineering</h2>
          <p className="sd-section-text">
            Building custom web applications meant designing browser-based software around real
            daily workflows. Rather than forcing users into generic templates, these projects were
            structured around specific roles, permissions, and operational data — accessible across
            desktop and mobile devices.
          </p>
        </div>
      </section>

      <section className="sd-section sd-alt-bg">
        <div className="sd-section-inner">
          <h2 className="sd-section-title">Types of Web Systems Explored</h2>
          <div className="sd-grid">
            {[
              { title: 'Management Systems', desc: 'Browser-based systems for organizing admissions, student records, policies, and operations centrally.' },
              { title: 'User & Client Portals', desc: 'Role-based portals enabling users and administrators to access relevant data cleanly.' },
              { title: 'Admin & Reporting Dashboards', desc: 'Real-time dashboards presenting attendance, fee records, and operational summaries.' },
              { title: 'Multi-Step Workflow Apps', desc: 'Applications automating structured processes with state tracking and notifications.' },
              { title: 'Modular Web Platforms', desc: 'Configurable web architectures where modules can be enabled based on actual usage needs.' },
              { title: 'Responsive Web Interfaces', desc: 'Fast-loading React interfaces designed for clear usability across mobile and desktop screens.' },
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
            <li>Understanding real workflows before designing the frontend or database structure.</li>
            <li>Clean, semantic HTML and responsive design across screen sizes.</li>
            <li>Fast initial load times and intuitive navigation flows.</li>
            <li>Role-based authentication, authorisation, and responsible data handling.</li>
            <li>Maintainable backend APIs and structured database design.</li>
          </ul>
        </div>
      </section>

      <section className="sd-cta-section">
        <h2 className="sd-cta-title">Explore Completed Web Projects</h2>
        <p className="sd-cta-desc">
          Review the practical web applications showcased from our collaboration, including Vidhai ERP.
        </p>
        <div className="sd-cta-row" style={{ justifyContent: 'center' }}>
          <Link to="/products" className="sd-btn-primary">Explore Projects →</Link>
          <Link to="/lets-build" className="sd-btn-secondary">Status &amp; Contact</Link>
        </div>
      </section>
    </main>
  );
};

export default WebApplications;
