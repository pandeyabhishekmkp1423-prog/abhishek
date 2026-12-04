import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '@/src/data/profile';
import { PageMeta } from '@/src/components/seo/PageMeta';

export const ContactHomeBand = () => {
  return (
    <section aria-labelledby="home-contact-heading" className="py-16 sm:py-20 md:py-24 border-t rule">
      <div className="site-container flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-indigo-muted mb-3">Contact</p>
          <h2
            id="home-contact-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.06] text-ink"
          >
            Have a project or system in mind?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            Available for website development, custom React/Next.js applications, CRM/ERP builds,
            and e-commerce work.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-ink text-vanilla text-sm font-bold hover:opacity-90 transition-opacity"
          >
            <span>Send an email</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full border border-ink/25 text-ink text-sm font-bold hover:bg-cream transition-colors"
          >
            <span>Contact details</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export const Contact = () => {
  return (
    <>
      <PageMeta
        title="Contact — Abhishek Pandey"
        description="Get in touch with Abhishek Pandey in Lucknow, India via email, phone, or WhatsApp to discuss web development, CRM/ERP, or e-commerce projects."
        path="/contact"
      />

      <section aria-labelledby="contact-page-heading" className="py-16 sm:py-20 md:py-28 bg-ink text-vanilla">
        <div className="site-container grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16">
          <div>
            <p className="text-sm font-semibold text-vanilla/70 mb-3">Contact</p>
            <h1
              id="contact-page-heading"
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.02] text-balance"
            >
              Let’s talk about what you’re building.
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-vanilla/80 max-w-lg">
              Whether you need a new website, a custom business application, or improvements to an
              existing platform, reach out directly through any of the channels here.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-vanilla text-ink text-sm font-bold hover:bg-cream transition-colors"
              >
                <span>Email Abhishek</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full border border-vanilla/30 text-vanilla text-sm font-bold hover:bg-vanilla/10 transition-colors"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-6 lg:pt-2">
            <div className="border-t border-vanilla/20 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-vanilla/60">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 inline-block text-base sm:text-lg font-bold break-all hover:underline underline-offset-4"
              >
                {PROFILE.email}
              </a>
            </div>

            <div className="border-t border-vanilla/20 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-vanilla/60">
                Phone
              </p>
              <div className="mt-2 flex flex-col items-start gap-1">
                {PROFILE.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="inline-block text-base sm:text-lg font-bold hover:underline underline-offset-4"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>

            <div className="border-t border-vanilla/20 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-vanilla/60">
                WhatsApp
              </p>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-base sm:text-lg font-bold hover:underline underline-offset-4"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="border-t border-vanilla/20 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-vanilla/60">
                Location
              </p>
              <p className="mt-2 text-base sm:text-lg font-bold">{PROFILE.location}</p>
            </div>

            <div className="border-t border-vanilla/20 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-vanilla/60">
                GitHub
              </p>
              <a
                href={PROFILE.githubHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-base sm:text-lg font-bold hover:underline underline-offset-4"
              >
                <span>github.com/pandeyabhishekmkp1423-prog</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
