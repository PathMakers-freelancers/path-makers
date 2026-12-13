import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import './About.css';

// Image imports
import aboutHeroBg from '../assets/about-hero-bg.png';
import storyImg1 from '../assets/about-story-1.png';
import storyImg2 from '../assets/about-story-2.png';
import beliefBg from '../assets/about-belief-bg.jpg';
import aboutCtaBg from '../assets/about-cta-bg.jpg';
import promiseBg from '../assets/about-promise-bg.png';

const About = () => {
  const observerRef = useRef(null);

  useSEO({
    title: 'About PathMakers | Independent Freelance Technology Collaboration',
    description:
      'PathMakers began as an independent freelance technology collaboration during our academic years, focused on practical software development experience through real-world projects.',
    canonical: 'https://pathmakerstech.in/about',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': 'https://pathmakerstech.in/about#webpage',
      url: 'https://pathmakerstech.in/about',
      name: 'About PathMakers — Independent Freelance Technology Collaboration',
      description:
        'Historical background and engineering approach of PathMakers, an academic-era independent freelance technology collaboration.',
      isPartOf: { '@id': 'https://pathmakerstech.in/#website' },
    },
  });

  useEffect(() => {
    document.documentElement.classList.add('ab-snap-html');

    observerRef.current = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('ab-visible');
        }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.ab-animate').forEach((el) => observerRef.current.observe(el));

    return () => {
      document.documentElement.classList.remove('ab-snap-html');
      observerRef.current?.disconnect();
    };
  }, []);

  const approachItems = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      ),
      title: 'Practical Learning Through Real-World Requirements',
      sub: 'Turning academic knowledge into usable systems shaped by real operational needs.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
      title: 'Understanding Actual Business Challenges',
      sub: 'Examining daily workflows and friction points before deciding what to build.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
      title: 'Building Functional Software Solutions',
      sub: 'Developing practical web, mobile, and automation tools across multiple domains.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
      title: 'Exploring Modern Technologies',
      sub: 'Selecting reliable frontend, backend, database, and cloud tools suited to each problem.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
      title: 'Learning Through Development, Testing & Deployment',
      sub: 'Gaining hands-on engineering experience across the full software delivery cycle.',
    },
  ];

  return (
    <div className="about-page">
      {/* 01 HERO */}
      <section className="ab-hero" style={{ backgroundImage: `url(${aboutHeroBg})` }}>
        <div className="ab-hero-overlay" />
        <div className="ab-hero-left ab-animate">
          <p className="ab-eyebrow-dark">ABOUT PATHMAKERS</p>
          <h1 className="ab-hero-title">
            STARTED WITH<br className="ab-desktop-br" />{' '}
            <span className="ab-gold">CURIOSITY.</span><br className="ab-desktop-br" />{' '}
            BUILT THROUGH<br className="ab-desktop-br" />{' '}
            <span className="ab-gold">COLLABORATION.</span>
          </h1>
          <p className="ab-hero-desc">
            PathMakers originated as an independent freelance technology collaboration during our
            academic years — focused on gaining practical engineering experience by solving
            real-world software challenges.
          </p>
          <a href="#story" className="ab-btn-primary">Our Background &rarr;</a>
          <p className="status-micro-note status-micro-note--light" style={{ display: 'flex', marginTop: '14px' }}>
            Currently not accepting new projects.
          </p>
        </div>
      </section>

      {/* 02 STORY / HISTORICAL BACKGROUND */}
      <section id="story" className="ab-story-section">
        <div className="ab-story-left ab-animate">
          <p className="ab-eyebrow-story">HISTORICAL BACKGROUND</p>
          <h2 className="ab-section-title">
            ABOUT <span className="ab-gold">PATHMAKERS.</span>
          </h2>
          <p className="ab-story-bold">
            PathMakers began as an independent freelance technology collaboration during our
            academic years, driven by an interest in turning technical knowledge into practical
            software solutions.
          </p>
          <p className="ab-story-text">
            The initiative provided an opportunity to work on real-world requirements, collaborate
            on development projects, understand business workflows, and gain practical experience
            across different technology domains.
          </p>
          <p className="ab-story-text">
            Through this journey, we worked on solutions spanning education, insurance, business
            management and other practical applications.
          </p>
          <p className="ab-story-text">
            PathMakers represents a collection of experiences, collaborations and software projects
            developed through this initiative.
          </p>
          <p className="ab-story-italic">Practical engineering, real-world experience.</p>
          <div className="ab-story-meta">
            <div className="ab-story-date">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>Academic-Era Initiative</span>
            </div>
            <div className="ab-story-tag">
              <span className="ab-story-tag-title">Independent Collaboration.</span>{' '}
              <span className="ab-gold">›</span>
              <br />
              Historical Software Project Showcase.
            </div>
          </div>
        </div>

        <div className="ab-story-center ab-animate">
          <div className="ab-photo-stack">
            <div className="ab-photo ab-photo-top">
              <img src={storyImg1} alt="Academic software exploration" />
              <p className="ab-photo-label">Academic<br />learning...</p>
            </div>
            <div className="ab-photo ab-photo-bottom">
              <img src={storyImg2} alt="Practical software implementation" />
              <p className="ab-photo-label-right">...to real-world<br />software projects.</p>
            </div>
          </div>
        </div>

        <div className="ab-story-right ab-animate">
          {[
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              ),
              title: 'Explored',
              sub: 'Real Requirements',
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-2.82-1.17l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              ),
              title: 'Solved',
              sub: 'Practical Challenges',
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              ),
              title: 'Collaborated',
              sub: 'Across Domains',
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              ),
              title: 'Gained',
              sub: 'Engineering Experience',
            },
          ].map((item, i) => (
            <div className="ab-milestone" key={i} style={{ '--mi': i }}>
              <div className="ab-milestone-icon">{item.icon}</div>
              <div>
                <p className="ab-milestone-title">{item.title}</p>
                <p className="ab-milestone-sub">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03 OUR APPROACH & HISTORICAL DISCLAIMER */}
      <section id="approach" className="ab-approach-section">
        <div className="ab-approach-bg-glow" aria-hidden="true" />
        <div className="ab-approach-left ab-animate">
          <p className="ab-eyebrow-light ab-tracking-wide">OUR APPROACH &amp; DISCLOSURE</p>
          <h2 className="ab-approach-title">
            PRACTICAL ENGINEERING,<br className="ab-desktop-br" />{' '}
            <span className="ab-gold">TRANSPARENT HISTORY.</span>
          </h2>
          <div className="ab-approach-divider" />
          <p className="ab-approach-text">
            Every project in this showcase was built by working closely with real-world operational
            requirements — emphasizing clarity, maintainability, and hands-on engineering execution.
          </p>
          <div className="ab-disclaimer-box" role="note" aria-label="Historical Notice">
            <p className="ab-disclaimer-label">HISTORICAL DISCLAIMER</p>
            <p className="ab-disclaimer-text">
              IMPORTANT NOTICE: PathMakers originated as an independent freelance technology
              collaboration during our academic years, focused on practical learning through
              real-world software development projects. It was not established as an incorporated
              company or registered business entity.
            </p>
          </div>
        </div>

        <div className="ab-approach-right ab-animate">
          {approachItems.map((item, i) => (
            <div className="ab-approach-stat" key={i} style={{ '--fi': i }}>
              <div className="ab-approach-stat-icon">{item.icon}</div>
              <div>
                <p className="ab-approach-stat-title">{item.title}</p>
                <p className="ab-approach-stat-sub">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 CTA */}
      <section className="ab-cta-section" style={{ backgroundImage: `url(${aboutCtaBg})` }}>
        <div className="ab-cta-overlay" />
        <div className="ab-cta-left ab-animate">
          <p className="ab-cta-italic">Good work doesn't need noise;</p>
          <h2 className="ab-cta-title">IT NEEDS INTENTION.</h2>
        </div>
        <div className="ab-cta-divider" />
        <div className="ab-cta-right ab-animate">
          <p className="ab-cta-text">
            PathMakers is preserved as a historical record of independent freelance projects.<br />
            Focused on listening first, understanding workflows, and building practical solutions.
          </p>
        </div>
      </section>

      {/* 05 THE BELIEF */}
      <section className="ab-belief-section">
        <div className="ab-belief-bg" style={{ backgroundImage: `url(${beliefBg})` }}>
          <div className="ab-belief-overlay" />
        </div>

        <div className="ab-belief-content">
          <div className="ab-belief-left ab-animate">
            <p className="ab-eyebrow-story ab-tracking-wide">THE PRINCIPLE</p>
            <h2 className="ab-belief-title">
              A HUNGRY PERSON DOESN'T<br className="ab-desktop-br" />{' '}
              <span className="ab-gold">NEED A GOLDEN BISCUIT.</span>
            </h2>
            <p className="ab-belief-subtitle">
              We didn’t start with what could be built.<br className="ab-desktop-br" />{' '}
              We started with what was actually needed.
            </p>
            <p className="ab-belief-text">
              A simpler solution that fits a workflow<br className="ab-desktop-br" />{' '}
              can be more valuable than a sophisticated system<br className="ab-desktop-br" />{' '}
              that forces people to change the way they work.
            </p>
            <div className="ab-belief-divider" />
            <div className="ab-belief-quote-block">
              <div className="ab-belief-quote-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                </svg>
              </div>
              <p className="ab-belief-quote-text">
                The right solution isn't always<br className="ab-desktop-br" />{' '}
                the biggest one. It's the one that<br className="ab-desktop-br" />{' '}
                solves the right problem.
              </p>
            </div>
          </div>

          <div className="ab-belief-right ab-animate">
            <p className="ab-belief-floating-text">
              Not the biggest.<br className="ab-desktop-br" />{' '}
              Just the right one.
            </p>
          </div>
        </div>
      </section>

      {/* 06 CURRENT STATUS & SHOWCASE */}
      <section className="ab-promise-section">
        <div className="ab-promise-bg" style={{ backgroundImage: `url(${promiseBg})` }}>
          <div className="ab-promise-overlay" />
        </div>

        <div className="ab-promise-content">
          <div className="ab-promise-left ab-animate">
            <p className="ab-eyebrow-story ab-tracking-wide">CURRENT STATUS</p>
            <h2 className="ab-promise-title">
              HISTORICAL SHOWCASE.<br className="ab-desktop-br" />{' '}
              <span className="ab-gold">NOT ACCEPTING NEW<br className="ab-desktop-br" />PROJECTS.</span>
            </h2>
            <p className="ab-promise-text">
              PathMakers is maintained as a historical showcase of projects developed through an
              independent freelance collaboration during our academic years. The initiative is no
              longer actively accepting new development projects.
            </p>
            <div className="ab-promise-quote">
              <div className="ab-promise-quote-line" />
              <p>
                The goal was never to claim a corporate entity.<br />
                The goal was to gain <strong>practical engineering experience through real-world software.</strong>
              </p>
            </div>
          </div>

          <div className="ab-promise-right ab-animate">
            <div className="ab-promise-right-divider" />
            <div className="ab-promise-right-inner">
              <h3 className="ab-promise-cursive">
                Explore the completed<br />
                software showcase.
              </h3>
              <p className="ab-promise-right-text">
                Review the projects, architectures,<br />
                and solutions built during the collaboration.
              </p>
              <Link to="/products" className="ab-promise-btn" style={{ display: 'inline-block', textDecoration: 'none' }}>
                Explore Projects &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="ab-promise-bottom ab-animate">
          <div className="ab-promise-tags">
            <span className="ab-promise-line" />
            <span>Learning</span> <span className="ab-plus">+</span> <span>Collaboration</span> <span className="ab-plus">+</span> <span>Practical Software</span>
            <span className="ab-promise-line" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
