import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '@/src/data/projects';

export const FeaturedProjects = () => {
  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="py-16 sm:py-20 md:py-28 border-t rule"
    >
      <div className="site-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14">
          <div>
            <h2
              id="selected-work-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.06] text-ink"
            >
              Selected work
            </h2>
            <p className="mt-3 text-base md:text-lg text-muted max-w-xl">
              Production platforms, business management systems, and storefronts built for real
              operations.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:opacity-75 transition-opacity self-start sm:self-auto shrink-0 py-1"
          >
            <span>View all work</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {FEATURED_PROJECTS.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.38, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col"
            >
              <Link
                to={`/projects/${project.slug}`}
                className="block aspect-[16/9] w-full rounded-xl overflow-hidden bg-cream border rule focus-visible:outline-2 focus-visible:outline-ink"
              >
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? `${project.title} screenshot`}
                    width={1280}
                    height={720}
                    loading="lazy"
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
                  <h3 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-ink">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="hover:underline underline-offset-4 decoration-ink/40"
                    >
                      {project.title}
                    </Link>
                  </h3>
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
      </div>
    </section>
  );
};
