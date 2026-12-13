import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  useSEO({
    title: 'Privacy Policy — PathMakers',
    description:
      'Read the Privacy Policy of PathMakers, an independent freelance technology collaboration and historical software project showcase.',
    canonical: 'https://pathmakerstech.in/privacy',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy Policy — PathMakers',
      url: 'https://pathmakerstech.in/privacy',
      description: 'Privacy Policy for the PathMakers independent freelance software project showcase.',
    },
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    {
      id: 'section-1',
      num: '1',
      title: 'Introduction',
      paragraphs: [
        'This Privacy Policy explains how PathMakers collects, uses, stores, protects and otherwise processes personal information when you visit this website, contact us, review showcased projects, or use legacy software applications associated with the PathMakers collaboration.',
        'IMPORTANT NOTICE: PathMakers originated as an independent freelance technology collaboration during our academic years, focused on practical learning through real-world software development projects. It was not established as an incorporated company or registered business entity, and it is no longer actively accepting new development projects.',
      ],
    },
    {
      id: 'section-2',
      num: '2',
      title: 'Information We May Collect',
      paragraphs: [
        'We may collect information such as your name, email address, phone number, organisation details, communication details, and other information that you voluntarily provide when contacting us.',
        'When existing users interact with showcased or legacy applications, information necessary to operate, maintain, secure and support those applications may be processed.',
        'We may also collect technical information such as IP address, browser type, device information, operating system, pages visited, access times and general analytics information.',
        'We may receive information through emails, calls, WhatsApp messages, and other direct interactions.',
      ],
    },
    {
      id: 'section-3',
      num: '3',
      title: 'How We Use Information',
      paragraphs: [
        'We may use information to respond to enquiries, maintain existing showcased applications, provide technical support where applicable, and communicate regarding historical project records.',
        'We may use aggregated analytics information to understand how the website is accessed, maintain security, troubleshoot issues, and improve website reliability.',
      ],
    },
    {
      id: 'section-4',
      num: '4',
      title: 'How We Process and Share Information',
      paragraphs: [
        'We may share information with authorised collaborators, hosting providers, and infrastructure or communication service providers where reasonably necessary to operate the website or maintain existing applications.',
        'We do not sell or commercially trade your personal information as a product.',
        'We may disclose information where required by applicable law, legal process, government authority, court order, or where reasonably necessary to protect rights, users, systems or property.',
      ],
    },
    {
      id: 'section-5',
      num: '5',
      title: 'Consent and Your Choices',
      paragraphs: [
        'Where consent is required for processing, we will seek consent in an appropriate manner and for specified purposes.',
        'Where applicable, you may withdraw consent for processing based on consent, subject to legal, contractual and operational requirements.',
        'Withdrawal of consent may affect our ability to provide certain products, services or features where that information is necessary for their operation.',
      ],
    },
    {
      id: 'section-6',
      num: '6',
      title: 'Cookies and Similar Technologies',
      paragraphs: [
        'Our website may use cookies and similar technologies to maintain functionality, understand website usage, improve performance, remember preferences and support relevant features.',
        'Third-party services integrated into our website may also use their own cookies or similar technologies according to their respective policies.',
        'You may control certain cookies through your browser or available website settings, although disabling some cookies may affect website functionality.',
      ],
    },
    {
      id: 'section-7',
      num: '7',
      title: 'Payments and Third-Party Services',
      paragraphs: [
        'Payments may be processed through third-party payment providers, and PathMakers may receive limited transaction-related information necessary to confirm and manage the transaction.',
        'We do not intend to store complete payment card details unless specifically required and lawfully handled through an appropriate payment system.',
        'Third-party services used by us may process information according to their own privacy policies and terms.',
      ],
    },
    {
      id: 'section-8',
      num: '8',
      title: 'Data Security',
      paragraphs: [
        'We take reasonable technical, organisational and administrative measures to protect personal information against unauthorised access, misuse, alteration, disclosure, loss or destruction.',
        'No method of transmission, storage or electronic processing can be guaranteed to be completely secure, and therefore we cannot guarantee absolute security of information.',
      ],
    },
    {
      id: 'section-9',
      num: '9',
      title: 'Data Retention',
      paragraphs: [
        'We retain personal information only for as long as reasonably necessary for the purposes for which it was collected, to provide services, maintain business and financial records, resolve disputes, enforce agreements, comply with legal obligations and protect our legitimate interests.',
        'When information is no longer required, it may be deleted, anonymised or otherwise handled in accordance with applicable legal and operational requirements.',
      ],
    },
    {
      id: 'section-10',
      num: '10',
      title: 'Your Privacy Rights',
      paragraphs: [
        'Subject to applicable law, you may have rights relating to access to your personal information, correction of inaccurate information, withdrawal of consent where applicable, grievance redressal and other rights available under applicable data protection law.',
        'Requests relating to your personal information may be submitted through the contact details provided in this Privacy Policy, and we may require reasonable information to verify the identity of the requester.',
      ],
    },
    {
      id: 'section-11',
      num: '11',
      title: "Children's Privacy",
      paragraphs: [
        'Our website and general services are not intentionally designed to collect personal information directly from children without appropriate legal basis, consent or involvement of a parent or lawful guardian where required.',
        'If we become aware that personal information has been collected in circumstances where it should not have been, we will take appropriate steps in accordance with applicable law.',
      ],
    },
    {
      id: 'section-12',
      num: '12',
      title: 'External Websites and Services',
      paragraphs: [
        'Our website may contain links or integrations to third-party websites, applications, payment services, social platforms or other external services.',
        'PathMakers is not responsible for the privacy practices, security or content of third-party services, and users should review the applicable policies of those services before providing information to them.',
      ],
    },
    {
      id: 'section-13',
      num: '13',
      title: 'Project Transitions',
      paragraphs: [
        'PathMakers is maintained as a historical showcase of projects developed during our academic-era freelance collaboration. Any transition of existing application maintenance or ownership is handled in accordance with applicable project agreements and data protection standards.',
      ],
    },
    {
      id: 'section-14',
      num: '14',
      title: 'Changes to This Privacy Policy',
      paragraphs: [
        'PathMakers reserves the right to modify, update or replace this Privacy Policy at any time to reflect changes in website content, technology, legal requirements or applicable regulations.',
        'The updated version will be published on this page with a revised Last Updated date.',
        'Your continued use of this website or applicable showcase links after an updated Privacy Policy becomes effective will be subject to the updated policy, to the extent permitted by applicable law.',
      ],
    },
    {
      id: 'section-15',
      num: '15',
      title: 'Contact and Privacy Enquiries',
      paragraphs: [
        'If you have questions, requests, complaints or concerns regarding this Privacy Policy or the processing of your personal information, you may contact PathMakers through the general contact details provided on this website.',
        'We will review and respond to privacy-related requests in accordance with applicable law and reasonable verification procedures.',
      ],
    },
  ];

  return (
    <div className="legal-page">
      {/* Hero Banner */}
      <section className="legal-hero">
        <div className="legal-hero-bg"></div>
        <div className="legal-hero-inner">
          <div className="legal-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Privacy Policy</span>
          </div>
          <div className="legal-badge">Legal & Compliance</div>
          <h1>
            Privacy <span className="gold">Policy</span>
          </h1>
          <div className="legal-meta">
            <div className="legal-meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              <strong>PathMakers (Independent Freelance Collaboration)</strong>
            </div>
            <div className="legal-meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>Last Updated: December 13, 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="legal-container">
        {/* Content Body */}
        <main className="legal-content">
          {sections.map((sec) => (
            <div key={sec.id} id={sec.id} className="legal-card">
              <div className="legal-card-header">
                <div className="legal-card-num">{sec.num}</div>
                <h2>{sec.title}</h2>
              </div>
              <div className="legal-card-body">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="legal-p">
                    {p}
                  </p>
                ))}

                {sec.id === 'section-15' && (
                  <div className="legal-highlight-box">
                    <div className="legal-highlight-header">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                      General Contact Details
                    </div>
                    <div className="legal-contact-grid">
                      <div className="legal-contact-item">
                        <div className="legal-contact-icon">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                          </svg>
                        </div>
                        <div className="legal-contact-info">
                          <strong>Region</strong>
                          <p>Namakkal District, Tamil Nadu, India</p>
                        </div>
                      </div>
                      <div className="legal-contact-item">
                        <div className="legal-contact-icon">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                            <polyline points="22,6 12,13 2,6"></polyline>
                          </svg>
                        </div>
                        <div className="legal-contact-info">
                          <strong>Email</strong>
                          <p><a href="mailto:noreply.pathmakers@gmail.com">noreply.pathmakers@gmail.com</a></p>
                        </div>
                      </div>
                      <div className="legal-contact-item">
                        <div className="legal-contact-icon">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                          </svg>
                        </div>
                        <div className="legal-contact-info">
                          <strong>Phone</strong>
                          <p><a href="tel:+919994830372">+91 9994830372</a></p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
