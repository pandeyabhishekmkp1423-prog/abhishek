import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '@/src/data/profile';
import { PageMeta } from '@/src/components/seo/PageMeta';

const CAPABILITIES = [
  {
    title: 'Websites & React / Next.js Applications',
    detail:
      'Responsive websites and interactive web applications structured for speed, clarity, and maintainability.',
  },
  {
    title: 'CRM, ERP & Business Management Systems',
    detail:
      'Custom internal portals, role-based workspaces, attendance, inventory, and billing workflows tailored to operations.',
  },
  {
    title: 'E-Commerce Platforms',
    detail:
      'Online storefronts, catalog and order workflows, Shopify builds, and admin tools for managing stock and customers.',
  },
  {
    title: 'APIs, Databases & Digital Experience',
    detail:
      'Database-driven applications, third-party API integrations, technical SEO foundations, and ongoing product iteration.',
  },
];

export const AboutPreview = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-preview-heading"
      className="py-16 sm:py-20 md:py-28 bg-cream border-t rule"
    >
      <div className="site-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20 items-start">
        <div>
          <p className="text-sm font-semibold text-indigo-muted mb-3">About</p>
          <h2
            id="about-preview-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.06] text-ink"
          >
            Built around how businesses actually work.
          </h2>
        </div>

        <div className="space-y-5 text-base sm:text-lg text-muted leading-relaxed">
          <p className="text-lg sm:text-xl font-medium text-ink leading-relaxed">
            I’m {PROFILE.name}, a developer based in {PROFILE.location}.
          </p>
          <p>
            I work across website development, React and Next.js applications, custom CRM and ERP
            systems, e-commerce platforms, API integrations, and database-driven products. My focus
            is straightforward: understand what a business needs, design clear interfaces, and build
            reliable software that teams and customers can actually use day to day.
          </p>
          <div className="pt-2">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-ink underline underline-offset-4 decoration-ink/40 hover:decoration-ink transition-colors"
            >
              <span>More about my approach</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export const AboutPage = () => {
  return (
    <>
      <PageMeta
        title="About — Abhishek Pandey"
        description="Abhishek Pandey is a Full-Stack Web Developer in Lucknow, India building websites, React & Next.js apps, CRM/ERP systems, and e-commerce platforms."
        path="/about"
      />

      <section aria-labelledby="about-page-heading" className="py-14 sm:py-20 md:py-28">
        <div className="site-container max-w-4xl">
          <p className="text-sm font-semibold text-indigo-muted mb-3">
            {PROFILE.name} · {PROFILE.location}
          </p>
          <h1
            id="about-page-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.04] text-ink text-balance"
          >
            Practical digital products built for real business workflows.
          </h1>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-[0.75fr_1.25fr] gap-8 md:gap-12 pt-10 border-t rule">
            <div>
              <p className="text-xl sm:text-2xl font-bold leading-snug text-ink">
                Full-stack web development grounded in clarity and reliability.
              </p>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-muted leading-relaxed">
              <p>
                I’m {PROFILE.name}, a developer working from {PROFILE.location}. Over my work across
                client websites and operational software, I’ve focused on building things that hold
                up in daily use rather than chasing unnecessary complexity.
              </p>
              <p>
                My work spans website development, React and Next.js applications, business
                management systems, custom CRM and ERP development, e-commerce platforms, API
                integrations, database-driven applications, and search-friendly digital experiences.
              </p>
              <p>
                Every project starts with understanding the operational problem—who uses the tool,
                what slows them down today, and what needs to be dependable once it goes live. From
                there, I design usable interfaces and build clean, maintainable functionality that
                supports the business without getting in the way.
              </p>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t rule">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-ink mb-8">
              Areas of work
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {CAPABILITIES.map((item, index) => (
                <div key={item.title} className="pt-5 border-t rule">
                  <span
                    aria-hidden="true"
                    className="text-xs font-bold text-indigo-muted tabular-nums"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 text-lg sm:text-xl font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-10 border-t rule flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <p className="text-base sm:text-lg font-semibold text-ink">
              Want to see how this translates into shipped projects?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-ink text-vanilla text-sm font-bold hover:opacity-90 transition-opacity"
              >
                Browse selected work
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full border border-ink/25 text-ink text-sm font-bold hover:bg-cream transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
