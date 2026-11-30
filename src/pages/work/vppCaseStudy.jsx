import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { vppImages } from '../../data/vppImages';
import { CaseStudyImage } from '../../components/case-study/CaseStudyImage';
import '../../styles/caseStudy.css';

const sections = [
  { id: 'sec-context', num: '01', label: 'Context' },
  { id: 'sec-problem', num: '02', label: 'Problem' },
  // { id: 'sec-constraints', num: '03', label: 'Constraints' },
  { id: 'sec-strategy', num: '03', label: 'Decisions' },
  { id: 'sec-flow', num: '04', label: 'Iteration' },
  { id: 'sec-impact', num: '05', label: 'Impact' },
  { id: 'sec-takeaways', num: '06', label: 'Reflections' },
];

const VPPCaseStudy = () => {
  const [activeSection, setActiveSection] = useState('sec-context');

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
      const yOffset = -110;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const tldrData = [
    { id: 'sec-context', label: 'Context', text: 'A busy fuel station in Mumbai operating 24/7 across physical paper registers, offline Excel sheets, and Tally.' },
    { id: 'sec-problem', label: 'Problem', text: 'Fragmented relay race: attendants wrote sales on paper, accountant manually typed into Excel, and re-entered into Tally the next day. Attendants faced 45–60 min unpaid waiting queues.' },
    // { id: 'sec-constraints', label: 'Constraints', text: 'A 3-week developer handoff sprint, no existing design system, and non-tech-savvy operational staff.' },
    { id: 'sec-strategy', label: 'Decisions', text: 'Skipped wireframes to test real numbers from day one; built an 8-button mobile screen for attendants, paired with a web portal for back-office staff & owner.' },
    { id: 'sec-flow', label: 'Key Iteration', text: 'Testing showed 3 of 4 attendants went back to paper because forms were blank; redesigned inputs to auto-populate opening meter readings from prior shift closing numbers.' },
    { id: 'sec-impact', label: 'Impact', text: 'Replaced manual bottlenecks with ~15 min digital shift closing, automated credit invoicing, targeted inline audit error flags, and real-time owner profit visibility.' },
    { id: 'sec-takeaways', label: 'Reflections', text: 'Forms should adapt to daily staff habits rather than database requirements. On-site testing caught fundamental usability issues before release.' },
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
          <div className="cs-hero-tag">UX / UI Design · Enterprise Operations · Web &amp; Mobile</div>
          <h1 className="cs-hero-title">Fuel Station Operations: Digitizing Daily Reconciliation &amp; High-Stakes Cash Flows</h1>

          {/* KEY-VALUE METADATA STRIP */}
          <div className="cs-meta-strip" aria-label="Project Metadata">
            <div className="cs-meta-strip__item">
              <span className="cs-meta-strip__label">Role</span>
              <span className="cs-meta-strip__value">UX Designer</span>
            </div>
            <div className="cs-meta-strip__item">
              <span className="cs-meta-strip__label">Client</span>
              <span className="cs-meta-strip__value">Vikram Fuel</span>
            </div>
            <div className="cs-meta-strip__item">
              <span className="cs-meta-strip__label">Platforms</span>
              <span className="cs-meta-strip__value">Android + Web</span>
            </div>
            <div className="cs-meta-strip__item">
              <span className="cs-meta-strip__label">Timeline</span>
              <span className="cs-meta-strip__value">3–5 Weeks</span>
            </div>
            <div className="cs-meta-strip__item cs-meta-strip__item--full">
              <span className="cs-meta-strip__label">Core Deliverables</span>
              <span className="cs-meta-strip__value">Cashier Entry App, Accountant Web Portal, Owner Dashboard</span>
            </div>
          </div>

          {/* KEY PROJECT METRICS (BENTO GLOW) */}
          <div className="cs-stat-grid--v3" aria-label="Key Project Metrics">
            <div className="cs-stat-card-v3">
              <span className="cs-stat-badge-v3">Shift Handover</span>
              <span className="cs-stat-num-v3">~50%</span>
              <span className="cs-stat-label-v3">Shift handover dropped from 30–45 min to ~15–20 min</span>
            </div>
            <div className="cs-stat-card-v3">
              <span className="cs-stat-badge-v3">Workplace</span>
              <span className="cs-stat-num-v3">0 Unpaid OT</span>
              <span className="cs-stat-label-v3">Attendants finish their shifts and head home on schedule</span>
            </div>
            <div className="cs-stat-card-v3">
              <span className="cs-stat-badge-v3">Invoicing</span>
              <span className="cs-stat-num-v3">Instant</span>
              <span className="cs-stat-label-v3">Backend computes volume, dues, interest &amp; taxes for PDF</span>
            </div>
            <div className="cs-stat-card-v3">
              <span className="cs-stat-badge-v3">Compliance</span>
              <span className="cs-stat-num-v3">Zero Math</span>
              <span className="cs-stat-label-v3">Automated year-end tax reports with pinpoint error tracing</span>
            </div>
          </div>

          {/* MASTER EXECUTIVE TL;DR (TIMELINE FLOW) */}
          <div className="cs-master-tldr--v2" aria-label="Case Study Executive Summary">
            <div className="cs-tldr-header">
              <div className="cs-tldr-title-wrap">
                <span className="cs-tldr-icon" aria-hidden="true">⚡</span>
                <h3 className="cs-tldr-title">Executive Summary — Storyline Flow</h3>
              </div>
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
        </div>

        {/* STICKY SECTION NAV BAR */}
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
          <h2 className="cs-section-title">The Reality Behind the Project</h2>

          <p className="body-text">
            The client brief was simply to <em>&ldquo;digitize fuel station operations.&rdquo;</em>
          </p>

          <div className="problem-statement">
            Visiting the station revealed the business was actually running on a manual relay race:
          </div>

          <div className="cs-relay-steps" aria-label="Manual 3-Step Relay Workflow">
            <div className="cs-relay-step">
              <span className="cs-relay-num">1</span>
              <div className="cs-relay-info">
                <strong>Fuel attendants</strong> jotted down pump meter numbers and cash collections on paper sheets.
              </div>
            </div>
            <div className="cs-relay-step">
              <span className="cs-relay-num">2</span>
              <div className="cs-relay-info">
                <strong>The accountant</strong> manually re-typed those paper logs into an Excel spreadsheet.
              </div>
            </div>
            <div className="cs-relay-step">
              <span className="cs-relay-num">3</span>
              <div className="cs-relay-info">
                <strong>The next day</strong>, the accountant typed the exact same numbers into Tally for accounting and GST filing.
              </div>
            </div>
          </div>

          <p className="body-text">
            Three tools, identical numbers, entered three separate times by two different people.
          </p>

          {/* Highlighted Transitional Banner */}
          <div className="cs-blindspots-banner">
            <span className="cs-blindspots-icon" aria-hidden="true">⚠️</span>
            <div className="cs-blindspots-banner-content">
              <span className="cs-blindspots-label">Operational Blind Spots</span>
              <div className="cs-blindspots-title">
                Beyond double data entry, the station had serious operational blind spots:
              </div>
            </div>
          </div>

          {/* Highlighted Blindspot Cards */}
          <div className="blindspots-grid">
            <div className="blindspot-card">
              <div className="blindspot-header">
                <span className="blindspot-pill">Cash Shrinkage &amp; Petty Theft Risk</span>
              </div>
              <p className="blindspot-desc">
                Because fuel sales and cash collected were reconciled a day late on Excel, petty cash shortages were too difficult to trace back to an individual shift.
              </p>
            </div>
            <div className="blindspot-card">
              <div className="blindspot-header">
                <span className="blindspot-pill">Tax Season Chaos</span>
              </div>
              <p className="blindspot-desc">
                Reconciling an entire financial year meant days of manual audits to find why numbers didn't balance.
              </p>
            </div>
            <div className="blindspot-card">
              <div className="blindspot-header">
                <span className="blindspot-pill">Blind Management</span>
              </div>
              <p className="blindspot-desc">
                The owner had no live visibility into daily profits, fuel stock, or credit dues without calling the accountant.
              </p>
            </div>
          </div>

          <div className="highlight-block" style={{ marginBottom: '24px' }}>
            I designed both sides of the platform: a practical Android app for fuel attendants on the station ground, and an information-dense web dashboard for the accountant, managers, and the owner.
          </div>

          <figure className="relative left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-[1080px] my-10 cs-figure-breakout">
            <img
              src={vppImages.hero.src}
              alt={vppImages.hero.alt}
              className="w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
              loading="lazy"
            />
            <figcaption className="mt-3 text-center text-sm text-neutral-400 cs-figure-caption">
              Android Attendant App shown alongside the Desktop Accounting Portal and Owner Profit Dashboard.
            </figcaption>
          </figure>
        </section>

        {/* SECTION 2: ON-SITE DISCOVERY */}
        <section id="sec-problem" className="cs-section">
          <div className="cs-section-eyebrow">02 — On-site Discovery</div>
          <h2 className="cs-section-title">What We Found on the Ground</h2>

          <p className="body-text">
            Shadowing actual shift changes revealed where the manual process broke down:
          </p>

          <figure className="relative left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-[1080px] my-10 cs-figure-breakout">
            <img
              src={vppImages.discovery.src}
              alt={vppImages.discovery.alt}
              className="w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
              loading="lazy"
            />
            <figcaption className="mt-3 text-center text-sm text-neutral-400 cs-figure-caption">
              Legacy paper shift registers, tally chits, and manual Excel spreadsheets documented during on-site shadowing.
            </figcaption>
          </figure>

          {/* LEGACY PROCESS RELAY & FRICTION POINTS (PRESERVED / HIDDEN)
          <div className="sub-label">Legacy Process Relay &amp; Friction Points</div>
          <div className="step-flow-container" aria-label="Legacy 3-Step Relay Workflow">
            <div className="step-flow-grid step-flow-grid--3">
              <div className="step-flow-card">
                <div className="step-flow-top">
                  <span className="step-flow-badge">Step 1</span>
                  <span className="step-flow-connector" aria-hidden="true">→</span>
                </div>
                <div className="step-flow-title">Attendant Writes on Paper</div>
                <div className="step-flow-friction">
                  <strong>Friction 1</strong>
                  45–60 min unpaid queue waiting to hand in cash
                </div>
              </div>

              <div className="step-flow-card">
                <div className="step-flow-top">
                  <span className="step-flow-badge">Step 2</span>
                  <span className="step-flow-connector" aria-hidden="true">→</span>
                </div>
                <div className="step-flow-title">Accountant Transcribes to Excel</div>
                <div className="step-flow-friction">
                  <strong>Friction 2</strong>
                  Any mistake meant manually re-tracing every entry and calculations
                </div>
              </div>

              <div className="step-flow-card">
                <div className="step-flow-top">
                  <span className="step-flow-badge">Step 3</span>
                  <span className="step-flow-connector" aria-hidden="true">✓</span>
                </div>
                <div className="step-flow-title">Re-enters into Tally</div>
                <div className="step-flow-friction">
                  <strong>Friction 3</strong>
                  Lagged reports; owner has zero live profit visibility
                </div>
              </div>
            </div>
          </div>
          */}

          <div className="discovery-points-list">
            <div className="discovery-point-card">
              <span className="discovery-point-pill">The Normalized Handover Queue</span>
              <p className="discovery-point-desc">
                Attendants routinely lost 45–60 minutes of unpaid personal time after an 8-hour shift waiting outside the office to balance physical cash with the accountant.
              </p>
            </div>
            <div className="discovery-point-card">
              <span className="discovery-point-pill">The Chit-and-WhatsApp Invoicing Loop</span>
              <p className="discovery-point-desc">
                On the 1st of every month, generating fleet bills meant pulling loose chits, manual interest and GST math, printing paper receipts, and messaging phone photos on WhatsApp.
              </p>
            </div>
            <div className="discovery-point-card">
              <span className="discovery-point-pill">Forensic Spreadsheet Audits</span>
              <p className="discovery-point-desc">
                When physical cash didn't match meter totals, the accountant spent hours recalculating nozzle entries line-by-line across paper registers and Excel.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: CONSTRAINTS (PRESERVED / HIDDEN)
        <section id="sec-constraints" className="cs-section">
          <div className="cs-section-eyebrow">03 — Real Constraints</div>
          <h2 className="cs-section-title">Practical Design Constraints Under Deadline Pressure</h2>

          <p className="body-text">
            With less than 3 weeks to initial developer handoff and zero design system in place, every design choice focused on clarity and operational speed:
          </p>

          <div className="constraints-list">
            <div className="constraint-item-card">
              <span className="constraint-pill">3-Week Developer Handoff Sprint</span>
              <p className="constraint-desc">
                Developers and founders needed concrete screen specifications without waiting for abstract wireframing rounds.
              </p>
            </div>
            <div className="constraint-item-card">
              <span className="constraint-pill">Non-Tech-Savvy Operational Staff</span>
              <p className="constraint-desc">
                Ground attendants possessed low digital literacy and worked under high-pressure, fast paced environment.
              </p>
            </div>
            <div className="constraint-item-card">
              <span className="constraint-pill">No Pre-Existing Design System</span>
              <p className="constraint-desc">
                Designed custom high-density tables, input forms, and status cards from scratch under tight deadlines.
              </p>
            </div>
            <div className="constraint-item-card">
              <span className="constraint-pill">High-Stakes Cash &amp; Inventory Accuracy</span>
              <p className="constraint-desc">
                Real money, credit ledgers, and fuel tank dip measurements meant zero tolerance for math ambiguity.
              </p>
            </div>
          </div>
        </section>
        */}

        {/* SECTION 3: STRATEGY & DECISIONS */}
        <section id="sec-strategy" className="cs-section">
          <div className="cs-section-eyebrow">03 — PRACTICAL DECISIONS</div>
          <h2 className="cs-section-title">Core Interface Architecture</h2>

          <p className="body-text">
            To bridge fast-paced, high-turnover forecourt shifts with back-office financial auditing, interface choices focused on speed, physical ergonomics, and zero-arithmetic input:
          </p>

          {/* SEQUENTIAL DECISION + PROOF NARRATIVE STACK */}
          <div className="decision-narrative-stack">
            {/* Block 1: Decision 01 */}
            <div className="decision-narrative-block">
              <div className="decision-card decision-card--horizontal">
                <span className="flow-path-badge decision-badge">DECISION 01</span>
                <h3 className="decision-card-title">8-Button Single-Tap Android Interface</h3>
                <p className="decision-card-desc">
                  Flattened cashier tasks into a fixed 8-button home screen that launches directly into streamlined data entry. By removing nested menus and manual cursor positioning, the flow allows forecourt attendants to log shift records in seconds without breaking focus during peak vehicle turnover.
                </p>
              </div>

              <figure className="relative left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-[1080px] my-8 cs-figure-breakout">
                <img
                  src={vppImages.decision1.src}
                  alt={vppImages.decision1.alt}
                  className="w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
                  loading="lazy"
                />
                <figcaption className="mt-3 text-center text-sm text-neutral-400 cs-figure-caption">
                  Two-step interaction architecture engineered to eliminate menu navigation and cursor positioning during shift handovers.
                </figcaption>
              </figure>
            </div>

            {/* Block 2: Decision 02 */}
            <div className="decision-narrative-block">
              <div className="decision-card decision-card--horizontal">
                <span className="flow-path-badge decision-badge">DECISION 02</span>
                <h3 className="decision-card-title">Automated Credit Fleet Billing &amp; Tax Reconciliation</h3>
                <p className="decision-card-desc">
                  Turned a 5 day manual billing process into a single day review. The system automatically tallies daily shift slips, adds carried over balances, and calculates separate GST slabs. The accountant just verifies the final totals and exports PDF invoices.
                </p>
              </div>

              <figure className="relative left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-[1080px] my-8 cs-figure-breakout">
                <img
                  src={vppImages.decision2.src}
                  alt={vppImages.decision2.alt}
                  className="w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
                  loading="lazy"
                />
                <figcaption className="mt-3 text-center text-sm text-neutral-400 cs-figure-caption">
                  Compressed month-end credit billing from a 5-day manual process into a single-day verification and WhatsApp dispatch workflow.
                </figcaption>
              </figure>
            </div>

            {/* Block 3: Decision 03 */}
            <div className="decision-narrative-block">
              <div className="decision-card decision-card--horizontal">
                <span className="flow-path-badge decision-badge">DECISION 03</span>
                <h3 className="decision-card-title">Automated Reconciliation &amp; Variance Guardrails</h3>
                <p className="decision-card-desc">
                  Replaced manual calculator cross-checking with automated accounting guardrails across the admin dashboard. By enforcing cross-ledger math, highlighting tank dip variations, and tracking every admin edit and tax mismatch inline, the system catches calculation gaps and inventory losses automatically.
                </p>
              </div>

              <figure className="relative left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-[1080px] my-8 cs-figure-breakout">
                <img
                  src={vppImages.decision3.src}
                  alt={vppImages.decision3.alt}
                  className="w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
                  loading="lazy"
                />
                <figcaption className="mt-3 text-center text-sm text-neutral-400 cs-figure-caption">
                  System-level accounting checks replacing manual single-person cross-verification across fuel, cash, and tax records.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* PRESERVED: Previous combined wireframes figure
          <figure className="relative left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-[1080px] my-10 cs-figure-breakout">
            <img
              src={vppImages.desktopWireframes.src}
              alt={vppImages.desktopWireframes.alt}
              className="w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
              loading="lazy"
            />
            <div className="img-gap" style={{ height: "16px" }} />
            <img
              src={vppImages.mobileWireframes.src}
              alt={vppImages.mobileWireframes.alt}
              className="w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
              loading="lazy"
            />
            <figcaption className="mt-3 text-center text-sm text-neutral-400 cs-figure-caption">
              Mobile 8-button interface alongside the Dense Desktop Tabular Grid and Credit Invoicing view.
            </figcaption>
          </figure>
          */}
        </section>

        {/* SECTION 4: USABILITY TESTING & ITERATION */}
        <section id="sec-flow" className="cs-section">
          <div className="cs-section-eyebrow">04 — Usability Testing</div>
          <h2 className="cs-section-title">Tested Where It Actually Mattered</h2>

          <p className="body-text">
            We tested the staging build on-site during a live evening shift change with real cash and fuel volumes:
          </p>

          <div className="pull-quote">
            <div className="pull-quote-text">
              &ldquo;3 out of 4 attendants reached for their paper logbook mid-task. The app gave them blank fields where they expected baseline numbers. We had designed for how a database stores records, not how attendants actually work on shift.&rdquo;
            </div>
            <div className="pull-quote-attr">
              On-site Station Testing Observation
            </div>
          </div>

          <div className="flow-paths-container">
            <div className="flow-path-card flow-path-card--a">
              <span className="flow-path-badge flow-path-badge--a">The Flaw</span>
              <h3 className="flow-path-title">Blank Field Obstacle</h3>
              <p className="flow-path-desc">
                Blank input fields forced attendants back to paper registers to look up starting numbers.
              </p>
            </div>

            <div className="flow-path-card flow-path-card--b">
              <span className="flow-path-badge flow-path-badge--b">The Key Iteration</span>
              <h3 className="flow-path-title">Auto-Populated Baseline Values</h3>
              <p className="flow-path-desc">
                Redesigned inputs to auto-populate opening meter readings directly from the previous shift's verified closing numbers. Attendants only log the closing digit; the system computes net liters and sales automatically.
              </p>
            </div>
          </div>

          <figure className="relative left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-[1080px] my-10 cs-figure-breakout">
            <img
              src={vppImages.mockupsAfterTest.src}
              alt={vppImages.mockupsAfterTest.alt}
              className="w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
              loading="lazy"
            />
            <figcaption className="mt-3 text-center text-sm text-neutral-400 cs-figure-caption">
              The original blank form compared to the pre-filled smart closing form.
            </figcaption>
          </figure>
        </section>

        {/* SECTION 5: OPERATIONAL IMPACT & TRANSFORMATION */}
        <section id="sec-impact" className="cs-section">
          <div className="cs-section-eyebrow">05 — Operational Impact &amp; Transformation</div>
          <h2 className="cs-section-title">From Manual Bottlenecks to Real-Time Visibility</h2>

          <p className="body-text">
            Replacing the three-step transcription chain transformed ground forecourt flow, eliminated unpaid overtime, and converted monthly commercial credit billing into an automated background engine.
          </p>

          <div className="cs-table-wrap">
            <table className="cs-table">
              <thead>
                <tr>
                  <th>Operational Dimension</th>
                  <th>BEFORE (Paper Registers &amp; Excel)</th>
                  <th>AFTER (Integrated Web &amp; Mobile System)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Shift Handover</strong></td>
                  <td>45–60 min unpaid queue waiting for manual register tally checks</td>
                  <td><strong>~15 min digital closing</strong> with zero hours of unpaid overtime</td>
                </tr>
                <tr>
                  <td><strong>Credit Invoicing</strong></td>
                  <td>Multi-day manual math, loose paper chits &amp; WhatsApp bill photos</td>
                  <td><strong>Instant PDF download</strong> with automated interest &amp; GST tax calculations</td>
                </tr>
                <tr>
                  <td><strong>Audit &amp; Error Tracing</strong></td>
                  <td>Forensic paper-chit searches when books failed to balance</td>
                  <td><strong>Targeted inline error flags</strong> pinpointing entry mismatches in daily audits</td>
                </tr>
                <tr>
                  <td><strong>Executive Visibility</strong></td>
                  <td>Blind operations; lagged manual transcription (Paper → Excel → Tally)</td>
                  <td><strong>Live owner dashboard</strong> tracking fuel margins, stock &amp; real-time cash flows</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="card-grid-two" style={{ marginTop: '24px' }}>
            <div className="info-card">
              <div className="info-card__title">~50% Faster Shift Closing &amp; 0 Unpaid Overtime</div>
              <p className="info-card__desc">
                Shift handover dropped from 45–60 min to ~15–20 min. Attendants finish their shifts and head home on schedule without waiting in office queues.
              </p>
            </div>
            <div className="info-card">
              <div className="info-card__title">Instant Credit PDF &amp; Zero Math Tax Audits</div>
              <p className="info-card__desc">
                Backend computes volume, previous dues, interest penalties, and taxes for 1-click PDF invoices. Automated tax reports pinpoint the exact date and entry of any discrepancy.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: HONEST RETROSPECTIVE */}
        <section id="sec-takeaways" className="cs-section">
          <div className="cs-section-eyebrow">06 — Reflection</div>
          <h2 className="cs-section-title">Honest Retrospective</h2>

          <div className="card-grid-three">
            <div className="info-card">
              <div className="info-card__title">Design for Habits, Not Database Rules</div>
              <p className="info-card__desc">
                Software shouldn't force users to look up numbers the system already knows. Pre-filling verified data removed the biggest barrier to ditching paper.
              </p>
            </div>
            <div className="info-card">
              <div className="info-card__title">Edge Cases Surface in Production</div>
              <p className="info-card__desc">
                A 2-week post-launch monitoring phase revealed complex GST split-interest edge cases on overdue credit accounts that never showed up in test scenarios.
              </p>
            </div>
            <div className="info-card">
              <div className="info-card__title">The Next Logical Step (IoT)</div>
              <p className="info-card__desc">
                The ultimate solution to attendant data entry isn't a better mobile form—it is direct pump hardware integration connecting dispensing units straight to the backend.
              </p>
            </div>
          </div>
        </section>

        {/* NEXT PROJECT NAVIGATION */}
        <Link className="next-project" to="/work/sharp">
          <div>
            <div className="next-label">Next project</div>
            <div className="next-title">SHARP — Hyperlocal campaign metrics redesign</div>
            <div className="next-cta-hint">Read case study →</div>
          </div>
          <div className="next-arrow">→</div>
        </Link>
      </main>
    </div>
  );
};

export default VPPCaseStudy;
