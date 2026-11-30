import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/caseStudy.css';

const sections = [
  { id: 'sec-context', num: '01', label: 'Context' },
  { id: 'sec-problem', num: '02', label: 'Problem' },
  { id: 'sec-constraints', num: '03', label: 'Constraints' },
  { id: 'sec-strategy', num: '04', label: 'Strategy' },
  { id: 'sec-flow', num: '05', label: 'Flow' },
  { id: 'sec-comparison', num: '06', label: 'Before/After' },
  { id: 'sec-shipped', num: '07', label: 'Impact' },
  { id: 'sec-takeaways', num: '08', label: 'Reflections' },
];

const VenyaCaseStudy = () => {
  const [activeSection, setActiveSection] = useState('sec-context');
  const [statVariant, setStatVariant] = useState('v1');
  const [tldrVariant, setTldrVariant] = useState('v1');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const activeItem = document.querySelector(`.cs-sticky-nav-item[href="#${activeSection}"]`);
    if (activeItem) {
      activeItem.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeSection]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -110; // offset for global nav + sticky subnav
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const tldrData = [
    { id: 'sec-context', label: 'Context', text: 'Equity Address created internal "Coins" credits (₹1 = 1 Coin) for luxury villa yield redemptions.' },
    { id: 'sec-problem', label: 'Problem', text: 'High-end product with a clunky 2005-era manual phone process, spreadsheet checks, & WhatsApp chats.' },
    { id: 'sec-constraints', label: 'Constraints', text: '15-day timeline, zero primary research budget, and no direct user access to HNW property owners.' },
    { id: 'sec-strategy', label: 'Strategy', text: 'Adapted familiar Airbnb/MMT mental models & Polaris inputs to move fast with high trust.' },
    { id: 'sec-flow', label: 'Flow', text: 'Designed 3-tap full credit redemption (Path A) and inline card/UPI deficit top-up checkout sheet (Path B).' },
    { id: 'sec-shipped', label: 'Impact', text: 'Delivered 100% self-serve Android app in 3 weeks, removing support bottlenecks & creating digital receipts.' },
    { id: 'sec-takeaways', label: 'Takeaways', text: 'Pragmatic pattern reuse beats custom UI under deadline pressure; credit math transparency builds luxury trust.' },
  ];

  return (
    <div className="venya-case-study">
      {/* GLOBAL NAV */}
      <nav className="global-nav" aria-label="Site navigation">
        <Link className="nav-logo" to="/">
          Sandeep <span>Pawar</span>
        </Link>
        <Link className="nav-back" to="/">
          ← Back to work
        </Link>
      </nav>

      <main id="main-content" className="page-content">
        {/* HERO SECTION */}
        <div className="cs-hero">
          <div className="cs-hero-tag">UI Design · Luxury PropTech · Mobile</div>
          <h1 className="cs-hero-title">Venya-X: Designing a Self-Serve Villa Booking Flow in 3 Weeks</h1>

          {/* KEY-VALUE METADATA STRIP */}
          <div className="cs-meta-strip" aria-label="Project Metadata">
            <div className="cs-meta-strip__item">
              <span className="cs-meta-strip__label">Role</span>
              <span className="cs-meta-strip__value">UI Designer</span>
            </div>
            <div className="cs-meta-strip__item">
              <span className="cs-meta-strip__label">Client</span>
              <span className="cs-meta-strip__value">Equity Address</span>
            </div>
            <div className="cs-meta-strip__item">
              <span className="cs-meta-strip__label">Platform</span>
              <span className="cs-meta-strip__value">Android</span>
            </div>
            <div className="cs-meta-strip__item">
              <span className="cs-meta-strip__label">Timeline</span>
              <span className="cs-meta-strip__value">3 Weeks</span>
            </div>
            <div className="cs-meta-strip__item cs-meta-strip__item--full">
              <span className="cs-meta-strip__label">Deliverable</span>
              <span className="cs-meta-strip__value">End-to-End Booking &amp; Credit Redemption Flow</span>
            </div>
          </div>

          {/* INTERACTIVE VARIANT SWITCHER CONTROLS */}
          <div className="variant-controls-bar">
            <div className="variant-controls-label">
              <span aria-hidden="true">🎨</span> Try Component Variants:
            </div>

            <div className="variant-button-group">
              <span className="cs-tldr-sub" style={{ marginRight: '6px' }}>Stat Grid:</span>
              <button
                className={`variant-select-btn ${statVariant === 'v1' ? 'active' : ''}`}
                onClick={() => setStatVariant('v1')}
              >
                V1: Accent Cards
              </button>
              <button
                className={`variant-select-btn ${statVariant === 'v2' ? 'active' : ''}`}
                onClick={() => setStatVariant('v2')}
              >
                V2: Connected Strip
              </button>
              <button
                className={`variant-select-btn ${statVariant === 'v3' ? 'active' : ''}`}
                onClick={() => setStatVariant('v3')}
              >
                V3: Bento Glow
              </button>
            </div>

            <div className="variant-button-group">
              <span className="cs-tldr-sub" style={{ marginRight: '6px' }}>TL;DR Banner:</span>
              <button
                className={`variant-select-btn ${tldrVariant === 'v1' ? 'active' : ''}`}
                onClick={() => setTldrVariant('v1')}
              >
                V1: Executive Grid
              </button>
              <button
                className={`variant-select-btn ${tldrVariant === 'v2' ? 'active' : ''}`}
                onClick={() => setTldrVariant('v2')}
              >
                V2: Timeline Flow
              </button>
              <button
                className={`variant-select-btn ${tldrVariant === 'v3' ? 'active' : ''}`}
                onClick={() => setTldrVariant('v3')}
              >
                V3: Bento Cards
              </button>
            </div>
          </div>

          {/* STAT CALLOUT GRID VARIANTS */}
          {statVariant === 'v1' && (
            <div className="cs-stat-grid--v1" aria-label="Key Project Metrics (V1)">
              <div className="cs-stat-card">
                <span className="cs-stat-number">3 Weeks</span>
                <span className="cs-stat-label">End-to-end design &amp; spec execution</span>
              </div>
              <div className="cs-stat-card">
                <span className="cs-stat-number">100%</span>
                <span className="cs-stat-label">Self-serve digital booking flow</span>
              </div>
              <div className="cs-stat-card">
                <span className="cs-stat-number">0 Calls</span>
                <span className="cs-stat-label">Manual RM support phone bottleneck eliminated</span>
              </div>
              <div className="cs-stat-card">
                <span className="cs-stat-number">2 Paths</span>
                <span className="cs-stat-label">Clean redemption &amp; deficit top-up checkout</span>
              </div>
            </div>
          )}

          {statVariant === 'v2' && (
            <div className="cs-stat-grid--v2" aria-label="Key Project Metrics (V2)">
              <div className="cs-stat-item-v2">
                <span className="cs-stat-num-v2">3w</span>
                <span className="cs-stat-label-v2">Delivery timeline</span>
              </div>
              <div className="cs-stat-item-v2">
                <span className="cs-stat-num-v2">100%</span>
                <span className="cs-stat-label-v2">Digital self-serve</span>
              </div>
              <div className="cs-stat-item-v2">
                <span className="cs-stat-num-v2">0</span>
                <span className="cs-stat-label-v2">Phone RM dependencies</span>
              </div>
              <div className="cs-stat-item-v2">
                <span className="cs-stat-num-v2">2</span>
                <span className="cs-stat-label-v2">Payment pathways</span>
              </div>
            </div>
          )}

          {statVariant === 'v3' && (
            <div className="cs-stat-grid--v3" aria-label="Key Project Metrics (V3)">
              <div className="cs-stat-card-v3">
                <span className="cs-stat-badge-v3">Timeline</span>
                <span className="cs-stat-num-v3">3 Weeks</span>
                <span className="cs-stat-label-v3">From blank canvas to final dev handoff</span>
              </div>
              <div className="cs-stat-card-v3">
                <span className="cs-stat-badge-v3">Automation</span>
                <span className="cs-stat-num-v3">100%</span>
                <span className="cs-stat-label-v3">Self-serve redemption experience</span>
              </div>
              <div className="cs-stat-card-v3">
                <span className="cs-stat-badge-v3">Efficiency</span>
                <span className="cs-stat-num-v3">0 Calls</span>
                <span className="cs-stat-label-v3">Eliminated RM phone check bottlenecks</span>
              </div>
              <div className="cs-stat-card-v3">
                <span className="cs-stat-badge-v3">Checkout</span>
                <span className="cs-stat-num-v3">2 Flow Paths</span>
                <span className="cs-stat-label-v3">Full Coins &amp; Deficit Top-Up sheets</span>
              </div>
            </div>
          )}

          {/* MASTER EXECUTIVE TL;DR BANNER VARIANTS */}
          {tldrVariant === 'v1' && (
            <div className="cs-master-tldr--v1" aria-label="Case Study Executive Summary (V1)">
              <div className="cs-tldr-header">
                <div className="cs-tldr-title-wrap">
                  <span className="cs-tldr-icon" aria-hidden="true">⚡</span>
                  <h3 className="cs-tldr-title">Executive Summary — Case Study at a Glance</h3>
                </div>
                <span className="cs-tldr-sub">Variant 1: Minimalist 2-Column Key/Value Grid</span>
              </div>

              <div className="cs-tldr-grid">
                {tldrData.map((item) => (
                  <div key={item.id} className="cs-tldr-item">
                    <span className="cs-tldr-sec-name">{item.label}</span>
                    <p className="cs-tldr-sec-summary">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tldrVariant === 'v2' && (
            <div className="cs-master-tldr--v2" aria-label="Case Study Executive Summary (V2)">
              <div className="cs-tldr-header">
                <div className="cs-tldr-title-wrap">
                  <span className="cs-tldr-icon" aria-hidden="true">⚡</span>
                  <h3 className="cs-tldr-title">Executive Summary — Storyline Flow</h3>
                </div>
                <span className="cs-tldr-sub">Variant 2: Vertical Step-by-Step Timeline</span>
              </div>

              <div className="cs-tldr-v2-timeline">
                {tldrData.map((item, index) => (
                  <div key={item.id} className="cs-tldr-v2-node">
                    <div className="cs-tldr-v2-num">{`0${index + 1}`}</div>
                    <div className="cs-tldr-v2-content">
                      <div className="cs-tldr-v2-title">{item.label}</div>
                      <div className="cs-tldr-v2-desc">{item.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tldrVariant === 'v3' && (
            <div className="cs-master-tldr--v3" aria-label="Case Study Executive Summary (V3)">
              <div className="cs-tldr-header">
                <div className="cs-tldr-title-wrap">
                  <span className="cs-tldr-icon" aria-hidden="true">⚡</span>
                  <h3 className="cs-tldr-title">Executive Summary — Click to Jump</h3>
                </div>
                <span className="cs-tldr-sub">Variant 3: Interactive Bento Cards</span>
              </div>

              <div className="cs-tldr-v3-grid">
                {tldrData.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="cs-tldr-v3-card"
                    onClick={(e) => scrollToSection(e, item.id)}
                  >
                    <div className="cs-tldr-v3-top">
                      <span className="cs-tldr-v3-tag">{item.label}</span>
                      <span className="cs-tldr-v3-arrow" aria-hidden="true">↓</span>
                    </div>
                    <p className="cs-tldr-v3-summary">{item.text}</p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* STICKY SECTION NAV BAR (VARIANT 1: MINIMAL SUB-HEADER STRIP) */}
        <div className="cs-sticky-nav" aria-label="Section navigation">
          <div className="cs-sticky-nav-inner">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`cs-sticky-nav-item ${activeSection === sec.id ? 'active' : ''}`}
                onClick={(e) => scrollToSection(e, sec.id)}
              >
                <span className="cs-sticky-nav-num">{sec.num}</span>
                <span className="cs-sticky-nav-label">{sec.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* SECTION 1: THE REALITY BEHIND THE PROJECT */}
        <section id="sec-context" className="cs-section">
          <div className="cs-section-eyebrow">01 — Context &amp; Reality</div>
          <h2 className="cs-section-title">1. The Reality Behind the Project</h2>

          <p className="body-text">
            Equity Address lets high-net-worth investors buy fractional stakes in luxury holiday villas and earn rental yield on their investment. To keep things simple and avoid messy bank transfers whenever an owner wanted to stay at a property, the company created an internal credit system called &ldquo;Coins&rdquo; (where 1 Coin equals ₹1) to let them redeem their earnings for nights away.
          </p>

          <div className="problem-statement">
            The business problem was simple: <strong>the product was high-end, but the booking experience felt like calling customer service in 2005.</strong>
          </div>

          <p className="body-text">
            If an investor wanted to book a long weekend, they had to call a relationship manager, wait for someone to check a spreadsheet, get a verbal quote, and confirm everything over WhatsApp.
          </p>

          <p className="body-text">
            My job was to design an Android app in 3 weeks that took the team out of the middle and let investors browse, book, and redeem credits on their own. The balance I had to strike: make it feel like an exclusive, luxury service while keeping the transaction and wallet math dead simple.
          </p>

          {/* =========================================================================
              IMAGE PLACEHOLDER 1: Hero Showcase
              Replace this container with an image element or <CaseStudyImage> once exported.
              Recommended Aspect Ratio: 16:9
              ========================================================================= */}
          <div
            className="media-placeholder media-placeholder--16-9"
            role="img"
            aria-label="Hero Showcase — The property overview screen alongside the completed booking bottom sheet"
          >
            <div className="media-placeholder__inner">
              <span className="media-placeholder__badge">Image Placeholder · 16:9</span>
              <div className="media-placeholder__label">
                Hero Showcase — The property overview screen alongside the completed booking bottom sheet
              </div>
              <span className="media-placeholder__hint">Export ready: Swap with final production UI render</span>
            </div>
          </div>
        </section>

        {/* SECTION 2: WHY THE OLD WAY WAS FAILING */}
        <section id="sec-problem" className="cs-section">
          <div className="cs-section-eyebrow">02 — The Problem</div>
          <h2 className="cs-section-title">2. Why the Old Way Was Failing</h2>

          <p className="body-text">
            When every reservation relies on a phone call, little cracks turn into big headaches quickly:
          </p>

          <ul className="scan-list" style={{ marginBottom: '28px' }}>
            <li>
              <strong>No direct visibility:</strong> Investors couldn’t browse dates, see what was open, or look at villa details whenever they wanted. They had to wait on callbacks.
            </li>
            <li>
              <strong>Inconsistent math:</strong> Because staff explained coin conversions and balances verbally, investors frequently misunderstood how much yield they were actually spending.
            </li>
            <li>
              <strong>No paper trail:</strong> Bookings were confirmed informally over chat, leaving investors with no clear digital record or itinerary.
            </li>
          </ul>

          <div className="sub-label">Legacy Process Flow &amp; Friction Points</div>
          <div className="step-flow-container" aria-label="Legacy 4-Step Booking Workflow">
            <div className="step-flow-grid">
              <div className="step-flow-card">
                <div className="step-flow-top">
                  <span className="step-flow-badge">Step 1</span>
                  <span className="step-flow-connector" aria-hidden="true">→</span>
                </div>
                <div className="step-flow-title">Investor Calls Support</div>
                <div className="step-flow-friction">
                  <strong>Friction</strong>
                  Unnecessary phone call for mundane actions
                </div>
              </div>

              <div className="step-flow-card">
                <div className="step-flow-top">
                  <span className="step-flow-badge">Step 2</span>
                  <span className="step-flow-connector" aria-hidden="true">→</span>
                </div>
                <div className="step-flow-title">Manual Spreadsheet Check</div>
                <div className="step-flow-friction">
                  <strong>Friction</strong>
                  Waiting on callbacks &amp; availability bottlenecks
                </div>
              </div>

              <div className="step-flow-card">
                <div className="step-flow-top">
                  <span className="step-flow-badge">Step 3</span>
                  <span className="step-flow-connector" aria-hidden="true">→</span>
                </div>
                <div className="step-flow-title">Verbal Quote</div>
                <div className="step-flow-friction">
                  <strong>Friction</strong>
                  Misunderstood coin math &amp; inconsistent explanations
                </div>
              </div>

              <div className="step-flow-card">
                <div className="step-flow-top">
                  <span className="step-flow-badge">Step 4</span>
                  <span className="step-flow-connector" aria-hidden="true">✓</span>
                </div>
                <div className="step-flow-title">Informal WhatsApp Confirmation</div>
                <div className="step-flow-friction">
                  <strong>Friction</strong>
                  No verifiable digital receipt or audit trail
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              IMAGE PLACEHOLDER 2: Legacy Phone Flow Diagram
              Replace this container with an image element or <CaseStudyImage> once exported.
              Recommended Aspect Ratio: 16:9
              ========================================================================= */}
          <div
            className="media-placeholder media-placeholder--16-9"
            role="img"
            aria-label="Legacy Phone Flow Diagram — A quick view of the manual, 4-step offline loop"
          >
            <div className="media-placeholder__inner">
              <span className="media-placeholder__badge">Image Placeholder · 16:9</span>
              <div className="media-placeholder__label">
                Legacy Phone Flow Diagram — A quick view of the manual, 4-step offline loop
              </div>
              <span className="media-placeholder__hint">Export ready: Swap with legacy flow architecture render</span>
            </div>
          </div>
        </section>

        {/* SECTION 3: REAL CONSTRAINTS (NO FLUFF) */}
        <section id="sec-constraints" className="cs-section">
          <div className="cs-section-eyebrow">03 — Real Constraints</div>
          <h2 className="cs-section-title">3. Real Constraints (No Fluff)</h2>

          <p className="body-text">
            I had 15 working days and zero budget for primary research:
          </p>

          <ul className="scan-list">
            <li>
              <strong>No direct user interviews:</strong> I couldn't interview high-net-worth property owners directly. Instead, I relied on daily syncs with the founders and customer relationship managers who handled these calls every single day.
            </li>
            <li>
              <strong>No time to reinvent the wheel:</strong> On a 3-week timeline, inventing novel interaction patterns would only confuse users and slow down development.
            </li>
            <li>
              <strong>A tight scope:</strong> I focused purely on the core reservation journey—from picking a villa to confirming the booking and updating the wallet.
            </li>
          </ul>
        </section>

        {/* SECTION 4: MAKING PRAGMATIC DESIGN CHOICES UNDER PRESSURE */}
        <section id="sec-strategy" className="cs-section">
          <div className="cs-section-eyebrow">04 — Pragmatic Decisions</div>
          <h2 className="cs-section-title">4. Making Pragmatic Design Choices Under Pressure</h2>

          <p className="body-text">
            With the clock ticking, I didn't try to build an entire design system from scratch. I deliberately borrowed proven patterns so the experience felt familiar and trustworthy from day one:
          </p>

          <ul className="scan-list" style={{ marginBottom: '24px' }}>
            <li>
              <strong>Borrowing patterns from apps people already trust (Airbnb &amp; MakeMyTrip):</strong> When someone is spending significant money or yield credits, surprises are bad. I modeled the layout hierarchy, photo browsing, and calendar selection on Airbnb and MakeMyTrip so investors wouldn't need a tutorial to book a stay.
            </li>
            <li>
              <strong>Saving time with pre-built components (Shopify Polaris):</strong> High-stakes numbers need clean, readable inputs. Rather than handcrafting stepper controls, text fields, and numeric alerts, I adapted battle-tested components from Shopify Polaris.
            </li>
            <li>
              <strong>Android-first basics:</strong> I stuck to standard Material Design spacing, readable type sizes, and bottom sheets so the dev team could build without guessing.
            </li>
          </ul>

          <div className="sub-label">What I sourced vs. What I built</div>
          <div className="sourced-built-grid">
            <div className="sourced-built-card">
              <span className="sourced-built-tag sourced-built-tag--sourced">Adapted from Polaris</span>
              <h4>Form Inputs &amp; Controls</h4>
              <p>Form inputs, numeric steppers, and alert banners for reliable data entry and error prevention.</p>
            </div>
            <div className="sourced-built-card">
              <span className="sourced-built-tag sourced-built-tag--built">Custom-designed for Venya-X</span>
              <h4>Bespoke Luxury Experience</h4>
              <p>The editorial serif header hierarchy, villa photo cards, date selectors, coin balance chips, and the split-payment sheet.</p>
            </div>
          </div>

          {/* =========================================================================
              IMAGE PLACEHOLDER 3: Sourced vs. Custom Components Sheet
              Replace this container with an image element or <CaseStudyImage> once exported.
              Recommended Aspect Ratio: 16:9
              ========================================================================= */}
          <div
            className="media-placeholder media-placeholder--16-9"
            role="img"
            aria-label="Sourced vs. Custom Components Sheet — Visual breakdown showing adapted Polaris inputs alongside custom-styled Venya-X cards and screens"
          >
            <div className="media-placeholder__inner">
              <span className="media-placeholder__badge">Image Placeholder · 16:9</span>
              <div className="media-placeholder__label">
                Sourced vs. Custom Components Sheet — Visual breakdown showing adapted Polaris inputs alongside custom-styled Venya-X cards and screens
              </div>
              <span className="media-placeholder__hint">Export ready: Swap with component breakdown spec sheet</span>
            </div>
          </div>
        </section>

        {/* SECTION 5: HOW THE FLOW WORKS */}
        <section id="sec-flow" className="cs-section">
          <div className="cs-section-eyebrow">05 — Interaction Design</div>
          <h2 className="cs-section-title">5. How the Flow Works</h2>

          <p className="body-text">
            The booking flow handles two distinct situations:
          </p>

          <div className="flow-paths-container">
            <div className="flow-path-card flow-path-card--a">
              <span className="flow-path-badge flow-path-badge--a">Path A</span>
              <h3 className="flow-path-title">The Clean Booking (Enough Coins)</h3>
              <p className="flow-path-desc">
                If an investor has enough yield in their wallet, the process takes three quick steps:
              </p>
              <ol className="flow-path-steps">
                <li className="flow-path-step-item">
                  <strong>1. Property Screen:</strong> Shows their live Coins balance right next to the nightly price so they know what they can afford before picking dates.
                </li>
                <li className="flow-path-step-item">
                  <strong>2. Breakdown Sheet:</strong> Itemizes the nights, taxes, and the exact coin deduction from their yield balance.
                </li>
                <li className="flow-path-step-item">
                  <strong>3. Instant Confirmation:</strong> Generates a clean digital receipt and adds the trip directly to their upcoming stays dashboard.
                </li>
              </ol>
            </div>

            <div className="flow-path-card flow-path-card--b">
              <span className="flow-path-badge flow-path-badge--b">Path B</span>
              <h3 className="flow-path-title">The Deficit Flow (Not Enough Coins)</h3>
              <p className="flow-path-desc">
                If an investor wants a ₹60,000 stay but only has 40,000 Coins, kicking them out to an error screen would break the experience:
              </p>
              <ul className="flow-path-steps">
                <li className="flow-path-step-item">
                  <strong>Clear shortfall breakdown:</strong> The checkout sheet immediately shows the deficit (e.g., &ldquo;Short by 20,000 Coins&rdquo;).
                </li>
                <li className="flow-path-step-item">
                  <strong>In-flow top up:</strong> An integrated card lets them add the missing amount via card or UPI and complete the reservation in the same session without losing their selected dates.
                </li>
              </ul>
            </div>
          </div>

          {/* =========================================================================
              IMAGE PLACEHOLDER 4: Two Payment Paths UI
              Replace this container with an image element or <CaseStudyImage> once exported.
              Recommended Aspect Ratio: 16:9
              ========================================================================= */}
          <div
            className="media-placeholder media-placeholder--16-9"
            role="img"
            aria-label="Two Payment Paths UI — Side-by-side walkthrough of the clean redemption flow and the in-sheet deficit top-up"
          >
            <div className="media-placeholder__inner">
              <span className="media-placeholder__badge">Image Placeholder · 16:9</span>
              <div className="media-placeholder__label">
                Two Payment Paths UI — Side-by-side walkthrough of the clean redemption flow and the in-sheet deficit top-up
              </div>
              <span className="media-placeholder__hint">Export ready: Swap with side-by-side walkthrough screens</span>
            </div>
          </div>
        </section>

        {/* SECTION 6: BEFORE VS. AFTER */}
        <section id="sec-comparison" className="cs-section">
          <div className="cs-section-eyebrow">06 — Comparative Analysis</div>
          <h2 className="cs-section-title">6. Before vs. After</h2>

          <div className="comparison-grid-highcontrast">
            <div className="comp-card comp-card--before">
              <div className="comp-badge comp-badge--before">
                <span>✕</span> Legacy Phone Era
              </div>
              <h3 className="comp-title">BEFORE (The Phone Call Era)</h3>
              <ul className="comp-list">
                <li className="comp-list-item">
                  <span className="comp-icon comp-icon--before" aria-hidden="true">✕</span>
                  <span>Dependent on manual phone calls</span>
                </li>
                <li className="comp-list-item">
                  <span className="comp-icon comp-icon--before" aria-hidden="true">✕</span>
                  <span>Verbal, confusing coin calculations</span>
                </li>
                <li className="comp-list-item">
                  <span className="comp-icon comp-icon--before" aria-hidden="true">✕</span>
                  <span>Slow callbacks for dates</span>
                </li>
                <li className="comp-list-item">
                  <span className="comp-icon comp-icon--before" aria-hidden="true">✕</span>
                  <span>WhatsApp messages for confirmation</span>
                </li>
              </ul>
            </div>

            <div className="comp-card comp-card--after">
              <div className="comp-badge comp-badge--after">
                <span>✓</span> Self-Serve App
              </div>
              <h3 className="comp-title">AFTER (The Self-Serve App)</h3>
              <ul className="comp-list">
                <li className="comp-list-item">
                  <span className="comp-icon comp-icon--after" aria-hidden="true">✓</span>
                  <span>100% self-serve booking</span>
                </li>
                <li className="comp-list-item">
                  <span className="comp-icon comp-icon--after" aria-hidden="true">✓</span>
                  <span>Clear, automated numeric breakdown</span>
                </li>
                <li className="comp-list-item">
                  <span className="comp-icon comp-icon--after" aria-hidden="true">✓</span>
                  <span>Real-time calendar availability</span>
                </li>
                <li className="comp-list-item">
                  <span className="comp-icon comp-icon--after" aria-hidden="true">✓</span>
                  <span>Centralized digital trip records</span>
                </li>
              </ul>
            </div>
          </div>

          {/* =========================================================================
              IMAGE PLACEHOLDER 5: Side-by-Side Operational Comparison
              Replace this container with an image element or <CaseStudyImage> once exported.
              Recommended Aspect Ratio: 16:9
              ========================================================================= */}
          <div
            className="media-placeholder media-placeholder--16-9"
            role="img"
            aria-label="Side-by-Side Operational Comparison — Visual comparison between the old 4-step call process and the new self-serve interface"
          >
            <div className="media-placeholder__inner">
              <span className="media-placeholder__badge">Image Placeholder · 16:9</span>
              <div className="media-placeholder__label">
                Side-by-Side Operational Comparison — Visual comparison between the old 4-step call process and the new self-serve interface
              </div>
              <span className="media-placeholder__hint">Export ready: Swap with operational comparison graphic</span>
            </div>
          </div>
        </section>

        {/* SECTION 7: WHAT ACTUALLY SHIPPED */}
        <section id="sec-shipped" className="cs-section">
          <div className="cs-section-eyebrow">07 — Delivery &amp; Impact</div>
          <h2 className="cs-section-title">7. What Actually Shipped</h2>

          <div className="card-grid-two">
            <div className="info-card">
              <div className="info-card__title">Delivered in 3 weeks flat</div>
              <p className="info-card__desc">
                Handed off all Android UI flows, edge cases, and component documentation within the deadline.
              </p>
            </div>
            <div className="info-card">
              <div className="info-card__title">Freed up relationship managers</div>
              <p className="info-card__desc">
                Removed staff from mundane booking phone calls, letting them focus on actual investor relations instead of scheduling trips.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 8: HONEST TAKEAWAYS */}
        <section id="sec-takeaways" className="cs-section">
          <div className="cs-section-eyebrow">08 — Reflection</div>
          <h2 className="cs-section-title">8. Honest Takeaways</h2>

          <div className="card-grid-three">
            <div className="info-card">
              <div className="info-card__title">Familiarity beats novelty under pressure</div>
              <p className="info-card__desc">
                Borrowing proven patterns from apps like Airbnb wasn't cutting corners; it made the app safer and faster to ship.
              </p>
            </div>
            <div className="info-card">
              <div className="info-card__title">Proxy feedback works when needed</div>
              <p className="info-card__desc">
                While real user research is always the gold standard, syncs with the front-line staff taking those angry calls gave me the exact pain points I needed to solve.
              </p>
            </div>
            <div className="info-card">
              <div className="info-card__title">Discipline on scope</div>
              <p className="info-card__desc">
                Sticking purely to the booking loop kept us from drowning in nice-to-haves during a short 3-week sprint.
              </p>
            </div>
          </div>
        </section>

        {/* NEXT PROJECT / HOME NAVIGATION */}
        <Link className="next-project" to="/">
          <div>
            <div className="next-label">Back to portfolio</div>
            <div className="next-title">View all projects</div>
            <div className="next-cta-hint">Explore other case studies →</div>
          </div>
          <div className="next-arrow">↑</div>
        </Link>
      </main>
    </div>
  );
};

export default VenyaCaseStudy;
