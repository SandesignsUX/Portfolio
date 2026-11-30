import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function FeaturedImage({ project }) {
  return (
    <div className="pc-image pc-image--featured">
      <div className="pc-image-inner">
        {project.image ? (
          <img src={project.image} alt={project.imageAlt || project.title} />
        ) : (
          <div className="pc-image-placeholder">{project.placeholder}</div>
        )}
      </div>
    </div>
  );
}

function SmallImage({ project }) {
  return (
    <div className="pc-image-sm">
      <div
        className="pc-image-placeholder"
        style={{ fontSize: project.placeholderSize }}
      >
        {project.placeholder}
      </div>
      <span className="pc-image-tag">{project.imageTag}</span>
      <span className="pc-number">{project.number}</span>
    </div>
  );
}

function FeaturedCardBody({ project }) {
  return (
    <div className="pc-body pc-body--featured">
      <div className="pc-body-top">
        <div className="pc-meta-row">
          {project.badge && <span className="pc-meta-badge">{project.badge}</span>}
          {project.metaDomain && <span className="pc-meta-domain">{project.metaDomain}</span>}
        </div>

        <h3 className="pc-title pc-title--featured">{project.title}</h3>
        {project.subtitle && <p className="pc-subtitle">{project.subtitle}</p>}
        <p className="pc-desc pc-desc--featured">{project.description}</p>
      </div>

      <div className="pc-stats-grid" aria-label="Key Outcomes">
        <div className="pc-stat-cell pc-stat-cell--1">
          <div className="pc-stat-val">Significant</div>
          <div className="pc-stat-lbl">Faster shift handovers for fuel attendants</div>
        </div>
        <div className="pc-stat-cell pc-stat-cell--2">
          <div className="pc-stat-val">1-Click</div>
          <div className="pc-stat-lbl">Automated fleet invoicing for the accountant</div>
        </div>
        <div className="pc-stat-cell pc-stat-cell--3">
          <div className="pc-stat-val">Targeted</div>
          <div className="pc-stat-lbl">Discrepancy error tracing across daily audits</div>
        </div>

        {/* Quadrant 4: Final Terminal Inset CTA Tile */}
        <div className="pc-stat-cell pc-stat-cell--4 pc-stat-cell--v-tile">
          <div className="pc-tile-wrap">
            <div className="pc-tile-top">
              <span className="pc-tile-pulse"></span>
              <span className="pc-tile-tag">Deep Dive</span>
              <span className="pc-tile-readtime">8 min read</span>
            </div>
            <div className="pc-tile-action-row">
              <span className="pc-tile-title">Read Case Study</span>
              <span className="pc-tile-circle-arrow" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardBody({ project }) {
  const tagsAndArrow = (
    <div className="pc-footer">
      <div className="pc-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="pc-tag">
            {tag}
          </span>
        ))}
      </div>
      {project.actionLabel ? (
        <div className="pc-action-link">
          <span>{project.actionLabel}</span>
        </div>
      ) : (
        <motion.div
          className="pc-arrow"
          aria-hidden="true"
          whileHover={{ rotate: -12, scale: 1.06 }}
          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
        >
          →
        </motion.div>
      )}
    </div>
  );

  return (
    <div className="pc-body">
      <div className="pc-industry">{project.industry}</div>
      <div className="pc-title">{project.title}</div>
      <div className="pc-desc">{project.description}</div>
      {tagsAndArrow}
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  const className = [
    'project-card',
    project.featured ? 'project-card-featured' : 'project-card-small',
  ].join(' ');

  const cardInner = (
    <>
      {project.featured ? (
        <div className="pc-inner">
          <FeaturedImage project={project} />
          <FeaturedCardBody project={project} />
        </div>
      ) : (
        <>
          <SmallImage project={project} />
          <CardBody project={project} />
        </>
      )}
    </>
  );

  const motionProps = {
    className,
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] },
    whileHover: { y: -4, transition: { duration: 0.22 } },
  };

  const cardLabel = `View case study: ${project.title}`;

  if (project.href) {
    const linkClassName = `project-link${project.featured ? ' project-link-featured' : ''}`;
    const isInternal = project.href.startsWith('/');

    if (isInternal) {
      return (
        <Link
          to={project.href}
          className={linkClassName}
          aria-label={cardLabel}
          role="listitem"
        >
          <motion.div {...motionProps}>{cardInner}</motion.div>
        </Link>
      );
    }

    return (
      <a href={project.href} className={linkClassName} aria-label={cardLabel} role="listitem">
        <motion.div {...motionProps}>{cardInner}</motion.div>
      </a>
    );
  }

  return (
    <motion.div
      {...motionProps}
      role="listitem"
      style={project.featured ? { gridColumn: '1 / -1' } : undefined}
    >
      {cardInner}
    </motion.div>
  );
}
