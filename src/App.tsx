import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/sections/Hero';
import { FeaturedProjects } from './components/sections/FeaturedProjects';
import { Projects } from './components/sections/Projects';
import { ProjectDetail } from './components/sections/ProjectDetail';
import { AboutPage, AboutPreview } from './components/sections/About';
import { Contact, ContactHomeBand } from './components/sections/Contact';
import { PageMeta } from './components/seo/PageMeta';
import { PROFILE } from './data/profile';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

const Footer = () => (
  <footer className="py-10 border-t rule">
    <div className="site-container flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-muted">
      <p className="m-0">
        © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
      </p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <a
          href={`mailto:${PROFILE.email}`}
          className="hover:text-ink transition-colors break-all"
        >
          {PROFILE.email}
        </a>
        {PROFILE.phones.map((phone) => (
          <a
            key={phone.href}
            href={phone.href}
            className="hover:text-ink transition-colors whitespace-nowrap"
          >
            {phone.display}
          </a>
        ))}
        <a
          href={PROFILE.githubHref}
          target="_blank"
          rel="noreferrer"
          className="hover:text-ink transition-colors"
        >
          {PROFILE.githubLabel}
        </a>
      </div>
    </div>
  </footer>
);

const Home = () => (
  <>
    <PageMeta
      title="Abhishek Pandey — Full-Stack Web Developer"
      description="Portfolio of Abhishek Pandey, a Full-Stack Web Developer in Lucknow, India building websites, React & Next.js apps, CRM/ERP systems, and e-commerce platforms."
      path="/"
    />
    <Hero />
    <FeaturedProjects />
    <AboutPreview />
    <ContactHomeBand />
  </>
);

const NotFound = () => (
  <>
    <PageMeta
      title="Page Not Found — Abhishek Pandey"
      description="The requested page could not be found."
      path="/404"
    />
    <section className="site-container py-24 md:py-36">
      <p className="text-sm font-semibold text-indigo-muted">404</p>
      <h1 className="mt-2 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] text-ink">
        Page not found.
      </h1>
      <p className="mt-4 text-base text-muted max-w-md">
        The page you’re looking for doesn’t exist or may have moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center justify-center mt-8 min-h-[44px] px-5 py-2.5 rounded-full bg-ink text-vanilla text-sm font-bold hover:opacity-90 transition-opacity"
      >
        Back home
      </Link>
    </section>
  </>
);

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
