import React from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../../hooks/useSEO';
import './SolutionDetail.css';

const CustomSoftware = () => {
  useSEO({
    title: 'Custom Software Architecture & Showcase — PathMakers',
    description:
      'Explore custom software engineering approaches developed through the PathMakers independent freelance collaboration to match real-world operational workflows.',
    canonical: 'https://pathmakerstech.in/solutions/custom-software',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://pathmakerstech.in/solutions/custom-software#webpage',
      url: 'https://pathmakerstech.in/solutions/custom-software',
      name: 'Custom Software Architecture — PathMakers',
      description:
        'Custom software engineering showcase and workflow design approach from the PathMakers freelance collaboration.',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pathmakerstech.in/' },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://pathmakerstech.in/solutions' },
          { '@type': 'ListItem', position: 3, name: 'Custom Software', item: 'https://pathmakerstech.in/solutions/custom-software' },
        ],
      },
      isPartOf: { '@id': 'https://pathmakerstech.in/#website' },
    },
  });

  return (
    <main className="solution-detail-page">
      {/* Breadcrumb */}
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <ol className="breadcrumb-list">
          <li><Link to="/">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link to="/solutions">Solutions</Link></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">Custom Software</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="sd-hero">
        <div className="sd-hero-content">
          <div className="sd-eyebrow">PROJECT ARCHITECTURE — CUSTOM SOFTWARE</div>
          <h1 className="sd-title">
            Software Built Around<br />
            <span className="sd-highlight">Real Workflows.</span>
          </h1>
          <p className="sd-desc">
            Developed as part of the PathMakers freelance collaboration, our custom software projects
            focused on adapting systems to actual operational needs, team structures, and daily
            workflows rather than forcing manual workarounds.
          </p>
          <div className="sd-cta-row">
            <Link to="/products" className="sd-btn-primary">Explore Project Showcase →</Link>
            <Link to="/solutions" className="sd-btn-secondary">All Approaches</Link>
          </div>
        </div>
      </section>

      {/* What is Custom Software */}
      <section className="sd-section">
        <div className="sd-section-inner">
          <h2 className="sd-section-title">What Is Custom Software Development?</h2>
          <p className="sd-section-text">
            Custom software development is the process of designing, building and deploying software
            specifically for a particular set of users, functions or operational processes. Unlike
            generic off-the-shelf tools, bespoke systems avoid unnecessary bloat and match the exact
            workflow they are built to support.
          </p>
          <p className="sd-section-text">
            During the PathMakers collaboration, we gained practical experience designing internal
            management tools, ERP modules, and CRM workflows tailored to small and mid-sized
            organisations.
          </p>
        </div>
      </section>

      {/* What Was Built */}
      <section className="sd-section sd-alt-bg">
        <div className="sd-section-inner">
          <h2 className="sd-section-title">Areas Explored &amp; Built</h2>
          <div className="sd-grid">
            {[
              { title: 'Internal Operations Tools', desc: 'Applications designed for internal workflows — covering records, inventory, and approval tracking.' },
              { title: 'ERP Systems', desc: 'Modular ERP software connecting admissions, fees, attendance, and reporting in one system.' },
              { title: 'CRM Workflows', desc: 'Support and policy tracking platforms structured around real client-management requirements.' },
              { title: 'Admin Dashboards', desc: 'Role-based dashboards for managing structured data, operational summaries, and reports.' },
              { title: 'Stakeholder Portals', desc: 'Web portals allowing students, clients, or staff to view relevant information securely.' },
              { title: 'Workflow Automation', desc: 'Rule-based triggers and scheduled tasks designed to reduce repetitive manual entry.' },
            ].map((item, i) => (
              <div className="sd-card" key={i}>
                <h3 className="sd-card-title">{item.title}</h3>
                <p className="sd-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Custom */}
      <section className="sd-section">
        <div className="sd-section-inner">
          <h2 className="sd-section-title">Core Principles Applied</h2>
          <ul className="sd-list">
            <li>Understanding the operational problem before designing database schemas or screens.</li>
            <li>Avoiding unnecessary complexity and unused features.</li>
            <li>Maintaining clear control over data models and system architecture.</li>
            <li>Building modular structures that remain easy to test and maintain.</li>
            <li>Integrating cleanly with existing workflows and communication channels.</li>
          </ul>
          <p className="sd-section-text">
            PathMakers is maintained as a historical showcase of these practical implementations and
            is no longer actively accepting new development projects.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="sd-cta-section">
        <h2 className="sd-cta-title">Explore the Completed Project Showcase</h2>
        <p className="sd-cta-desc">
          View practical software applications built during the PathMakers freelance collaboration,
          or check the current initiative status.
        </p>
        <div className="sd-cta-row" style={{ justifyContent: 'center' }}>
          <Link to="/products" className="sd-btn-primary">Explore Projects →</Link>
          <Link to="/lets-build" className="sd-btn-secondary">Status &amp; Contact</Link>
        </div>
      </section>
    </main>
  );
};

export default CustomSoftware;
