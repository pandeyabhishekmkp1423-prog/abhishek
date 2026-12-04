import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/src/data/profile';
import './Hero.css';

export const Hero = () => {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="site-container">
        <div className="hero-grid">
          {/* Mobile-only header lockup pairing portrait and identity intentionally */}
          <div className="hero-mobile-identity">
            <div className="hero-portrait-frame hero-portrait-frame--mobile">
              <img
                src="/images/optimized/abhishek-avatar.webp"
                alt="Abhishek Pandey, Full-Stack Web Developer"
                width={800}
                height={800}
                fetchPriority="high"
                decoding="async"
                className="hero-portrait-img"
              />
            </div>
            <div className="hero-mobile-meta">
              <p className="hero-identity-name">{PROFILE.name}</p>
              <p className="hero-identity-role">
                {PROFILE.role} · {PROFILE.location}
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="hero-copy"
          >
            <p className="hero-desktop-label">
              {PROFILE.role} · {PROFILE.location}
            </p>

            <h1 id="hero-heading" className="hero-heading">
              Practical websites, apps, and business systems.
            </h1>

            <p className="hero-description">
              I’m {PROFILE.name}. I design and build React and Next.js applications, custom CRMs,
              ERPs, and e-commerce platforms shaped around real operational workflows.
            </p>

            <div className="hero-actions">
              <Link to="/projects" className="hero-primary">
                <span>Explore my work</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="hero-secondary">
                Get in touch
              </Link>
            </div>
          </motion.div>

          {/* Desktop & Tablet portrait column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="hero-desktop-portrait"
          >
            <div className="hero-portrait-frame hero-portrait-frame--desktop">
              <img
                src="/images/optimized/abhishek-avatar.webp"
                alt="Abhishek Pandey, Full-Stack Web Developer"
                width={800}
                height={800}
                fetchPriority="high"
                decoding="async"
                className="hero-portrait-img"
              />
            </div>
          </motion.div>
        </div>

        <div className="hero-transition">
          <span>Selected work</span>
          <a href="#selected-work" className="hero-scroll-link">
            <span>View featured projects</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
