import React from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../../hooks/useSEO';
import './SolutionDetail.css';

const BusinessAutomation = () => {
  useSEO({
    title: 'Business Process Automation Showcase — PathMakers',
    description:
      'Explore workflow and business process automation approaches developed as part of the PathMakers freelance collaboration to reduce manual work and improve consistency.',
    canonical: 'https://pathmakerstech.in/solutions/business-automation',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://pathmakerstech.in/solutions/business-automation#webpage',
      url: 'https://pathmakerstech.in/solutions/business-automation',
      name: 'Business Process Automation — PathMakers',
      description:
        'Business process automation patterns and engineering lessons from the PathMakers freelance collaboration.',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pathmakerstech.in/' },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://pathmakerstech.in/solutions' },
          { '@type': 'ListItem', position: 3, name: 'Business Automation', item: 'https://pathmakerstech.in/solutions/business-automation' },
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
          <li aria-current="page">Business Automation</li>
        </ol>
      </nav>

      <section className="sd-hero">
        <div className="sd-hero-content">
          <div className="sd-eyebrow">PROJECT ARCHITECTURE — PROCESS AUTOMATION</div>
          <h1 className="sd-title">
            Automate the Work<br />
            <span className="sd-highlight">That Repeats Itself.</span>
          </h1>
          <p className="sd-desc">
            Developed as part of the PathMakers freelance collaboration, our automation work
            focused on identifying repetitive manual tasks and turning predictable processes into
            reliable software workflows.
          </p>
          <div className="sd-cta-row">
            <Link to="/products" className="sd-btn-primary">Explore Project Showcase →</Link>
            <Link to="/solutions" className="sd-btn-secondary">All Approaches</Link>
          </div>
        </div>
      </section>

      <section className="sd-section">
        <div className="sd-section-inner">
          <h2 className="sd-section-title">What Is Business Process Automation?</h2>
          <p className="sd-section-text">
            Business process automation (BPA) uses software to execute recurring tasks or workflows
            that would otherwise require repetitive manual effort. It replaces repeated manual
            steps with clear rules, triggers, and structured data pipelines.
          </p>
          <p className="sd-section-text">
            Workflow automation connects separate steps, roles, and tools in an operation so that
            work progresses cleanly from start to finish with fewer manual handoffs and errors.
          </p>
        </div>
      </section>

      <section className="sd-section sd-alt-bg">
        <div className="sd-section-inner">
          <h2 className="sd-section-title">Automation Areas Implemented</h2>
          <div className="sd-grid">
            {[
              { title: 'Approval Workflows', desc: 'Structured request, review, and approval chains across administrative and operational tasks.' },
              { title: 'Data Entry & Reporting', desc: 'Replacing repetitive spreadsheet entry with validated forms and automated report summaries.' },
              { title: 'Notifications & Alerts', desc: 'Triggering automatic notifications via email, SMS, or in-app alerts on key events.' },
              { title: 'Fee & Billing Records', desc: 'Automating receipt generation, fee schedules, payment status tracking, and reminders.' },
              { title: 'Record Synchronization', desc: 'Keeping student, client, and operational records aligned across connected modules.' },
              { title: 'Stakeholder Updates', desc: 'Automated confirmations, reminders, and announcements for parents, students, and clients.' },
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
          <h2 className="sd-section-title">What Should Not Be Automated</h2>
          <p className="sd-section-text">
            Not every task benefits from automation. A core lesson from our collaboration projects
            was recognizing what should stay manual — because automating the wrong workflow creates
            more friction than it removes.
          </p>
          <ul className="sd-list">
            <li>Decisions requiring empathy, complex human judgment, or negotiation.</li>
            <li>Rare edge cases that happen too infrequently to justify complex logic.</li>
            <li>Rules that change constantly before they can be reliably codified.</li>
          </ul>
        </div>
      </section>

      <section className="sd-cta-section">
        <h2 className="sd-cta-title">Explore Completed Showcase Projects</h2>
        <p className="sd-cta-desc">
          See how workflow automation was applied across real systems like Vidhai ERP and Insurance CRM.
        </p>
        <div className="sd-cta-row" style={{ justifyContent: 'center' }}>
          <Link to="/products" className="sd-btn-primary">Explore Projects →</Link>
          <Link to="/lets-build" className="sd-btn-secondary">Status &amp; Contact</Link>
        </div>
      </section>
    </main>
  );
};

export default BusinessAutomation;
