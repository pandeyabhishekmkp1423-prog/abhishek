import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PROJECTS,
  type ProjectCategory,
} from '@/src/data/projects';
import { PageMeta } from '@/src/components/seo/PageMeta';

type FilterOption = 'All Work' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All Work',
  'Applications',
  'Websites',
  'Other Projects',
];

const directoryProjects = PROJECTS.filter((project) => !project.featured);

export const Projects = () => {
  const [filter, setFilter] = useState<FilterOption>('All Work');

  const visibleDirectory =
    filter === 'All Work'
      ? directoryProjects
      : directoryProjects.filter((project) => project.category === filter);

  return (
    <>
      <PageMeta
        title="Work & Projects — Abhishek Pandey"
        description="Selected web applications, custom CRMs, school ERPs, e-commerce platforms, and corporate websites built by Abhishek Pandey."
        path="/projects"
      />

      <section aria-labelledby="projects-page-heading" className="py-14 sm:py-20 md:py-28">
        <div className="site-container">
          <header className="max-w-3xl mb-12 md:mb-16">
            <p className="text-sm font-semibold text-indigo-muted mb-3">Selected &amp; Client Work</p>
            <h1
              id="projects-page-heading"
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.03] text-ink text-balance"
            >
              Websites, platforms, and systems built for practical use.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
              From multi-branch workshop ERPs and school administration portals to corporate websites
              and e-commerce stores. Select any project to read its scope or open the live site.
            </p>
          </header>

          {/* Featured Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 pb-16 md:pb-24 border-b rule">
            {FEATURED_PROJECTS.map((project, index) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="block aspect-[16/9] w-full rounded-xl overflow-hidden bg-cream border rule"
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} screenshot`}
                      width={1280}
                      height={720}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="block w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  )}
                </Link>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-indigo-muted uppercase tracking-[0.08em]">
                      {project.category}
                    </p>
                    <h2 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-ink">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="hover:underline underline-offset-4 decoration-ink/40"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit live website for ${project.title}`}
                      className="shrink-0 mt-1 w-10 h-10 rounded-full border border-ink/20 inline-flex items-center justify-center text-ink hover:bg-ink hover:text-vanilla transition-colors"
                    >
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Complete Project Directory */}
          <div className="pt-14 md:pt-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-[-0.03em] text-ink">
                  Additional projects
                </h2>
                <p className="mt-2 text-sm sm:text-base text-muted">
                  Websites, web applications, and digital builds across industries.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter projects by category"
              >
                {FILTER_OPTIONS.map((option) => {
                  const active = filter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFilter(option)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-4 py-1.5 rounded-full text-sm font-bold border transition-colors ${
                        active
                          ? 'bg-ink text-vanilla border-ink'
                          : 'border-ink/20 text-ink hover:bg-cream hover:border-ink/40'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {visibleDirectory.map((project, index) => (
                <article
                  key={project.slug}
                  className="border-t rule py-6 flex items-start justify-between gap-5 group"
                >
                  <div className="min-w-0 flex gap-4">
                    <span
                      aria-hidden="true"
                      className="text-indigo-muted text-xs font-bold pt-1.5 tabular-nums shrink-0"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-indigo-muted uppercase tracking-[0.08em]">
                        {project.category}
                      </p>
                      <h3 className="mt-1 text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-ink">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="hover:underline underline-offset-4 decoration-ink/40"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-muted leading-relaxed">
                        {project.shortDescription}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-bold">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="text-ink underline underline-offset-4 decoration-ink/35 hover:decoration-ink"
                        >
                          Project details
                        </Link>
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-muted hover:text-ink transition-colors"
                          >
                            <span>Live site</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-14 max-w-2xl border-l-2 border-indigo-muted pl-5 py-1">
              <p className="text-lg font-bold text-ink">More work behind the scenes</p>
              <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                Alongside the work listed here, I regularly build internal operational tools, API
                integrations, UI refinements, and ongoing production updates for businesses.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
