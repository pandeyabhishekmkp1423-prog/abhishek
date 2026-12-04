import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, getProjectBySlug } from '@/src/data/projects';
import { PageMeta } from '@/src/components/seo/PageMeta';

function formatDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <>
        <PageMeta
          title="Project Not Found — Abhishek Pandey"
          description="The requested project page could not be found."
          path={`/projects/${slug ?? ''}`}
        />
        <section className="py-24 md:py-36">
          <div className="site-container max-w-2xl">
            <p className="text-sm font-semibold text-indigo-muted">404</p>
            <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-ink">
              Project not found.
            </h1>
            <p className="mt-4 text-base text-muted">
              The project link may have moved or is no longer listed.
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 mt-8 px-5 py-2.5 rounded-full bg-ink text-vanilla text-sm font-bold hover:opacity-90 transition-opacity"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to all work</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const previousProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <>
      <PageMeta
        title={`${project.title} — Abhishek Pandey`}
        description={project.shortDescription}
        path={`/projects/${project.slug}`}
      />

      <article className="py-12 sm:py-16 md:py-24">
        <div className="site-container">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-bold text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to all work</span>
          </Link>

          <header className="mt-8 pb-10 border-b rule max-w-4xl">
            <p className="text-xs font-semibold text-indigo-muted uppercase tracking-[0.08em]">
              {project.category}
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.04] text-ink text-balance">
              {project.title}
            </h1>
            <p className="mt-5 text-base sm:text-xl text-muted leading-relaxed max-w-2xl">
              {project.shortDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-ink text-vanilla text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  <span>Visit live website</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-ink text-vanilla text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  <span>Request walkthrough</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}

              {project.url && (
                <span className="text-sm font-medium text-muted">{formatDomain(project.url)}</span>
              )}
            </div>
          </header>

          {/* Visual Showcase (only when real screenshot exists) or Typographic Summary Strip */}
          {project.image ? (
            <div className="mt-10 md:mt-12 rounded-xl overflow-hidden bg-cream border rule">
              <img
                src={project.image}
                alt={project.imageAlt ?? `${project.title} interface screenshot`}
                width={1280}
                height={720}
                decoding="async"
                className="block w-full h-auto object-cover"
              />
            </div>
          ) : (
            <div className="mt-10 p-6 sm:p-8 rounded-xl bg-cream border rule grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-semibold text-indigo-muted uppercase tracking-[0.08em]">
                  Category
                </p>
                <p className="mt-1.5 text-base font-bold text-ink">{project.category}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-indigo-muted uppercase tracking-[0.08em]">
                  Availability
                </p>
                <p className="mt-1.5 text-base font-bold text-ink">
                  {project.url ? 'Live public website' : 'Private / client deliverable'}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-indigo-muted uppercase tracking-[0.08em]">
                  Reference
                </p>
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-base font-bold text-ink underline underline-offset-4"
                  >
                    <span>{formatDomain(project.url)}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-1.5 text-base font-medium text-muted">
                    Walkthrough on request
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Narrative & Structured Details */}
          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-12 lg:gap-16">
            <div className="space-y-10">
              <section aria-labelledby="overview-heading">
                <h2
                  id="overview-heading"
                  className="text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-ink"
                >
                  Overview
                </h2>
                <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed">
                  {project.overview}
                </p>
              </section>

              {project.problem && (
                <section aria-labelledby="problem-heading" className="pt-8 border-t rule">
                  <h2
                    id="problem-heading"
                    className="text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-ink"
                  >
                    Problem being solved
                  </h2>
                  <p className="mt-3 text-base text-muted leading-relaxed">{project.problem}</p>
                </section>
              )}

              {project.solution && (
                <section aria-labelledby="solution-heading" className="pt-8 border-t rule">
                  <h2
                    id="solution-heading"
                    className="text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-ink"
                  >
                    Solution developed
                  </h2>
                  <p className="mt-3 text-base text-muted leading-relaxed">{project.solution}</p>
                </section>
              )}

              {project.notes && (
                <section className="p-5 rounded-xl bg-cream border rule">
                  <p className="text-sm text-muted leading-relaxed">{project.notes}</p>
                </section>
              )}
            </div>

            <aside className="space-y-8">
              {project.functionality && project.functionality.length > 0 && (
                <div className="pt-6 lg:pt-0 border-t lg:border-t-0 rule">
                  <h2 className="text-sm font-semibold text-indigo-muted uppercase tracking-[0.08em]">
                    Key functionality
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm sm:text-base text-ink list-disc pl-5">
                    {project.functionality.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies && project.technologies.length > 0 && (
                <div className="pt-6 border-t rule">
                  <h2 className="text-sm font-semibold text-indigo-muted uppercase tracking-[0.08em]">
                    Scope &amp; stack
                  </h2>
                  <ul className="mt-4 space-y-2 text-sm sm:text-base text-muted">
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-6 border-t rule">
                <h2 className="text-sm font-semibold text-indigo-muted uppercase tracking-[0.08em]">
                  Interested in similar work?
                </h2>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Reach out if you want to discuss a comparable website, CRM, ERP, or custom web
                  application.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 mt-4 text-sm font-bold text-ink underline underline-offset-4"
                >
                  <span>Start a conversation</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-16 pt-8 border-t rule grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div>
              {previousProject && (
                <Link
                  to={`/projects/${previousProject.slug}`}
                  className="group inline-flex flex-col items-start gap-1"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Previous project</span>
                  </span>
                  <span className="text-lg font-extrabold text-ink group-hover:underline underline-offset-4">
                    {previousProject.title}
                  </span>
                </Link>
              )}
            </div>

            <div className="sm:text-right">
              {nextProject && (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="group inline-flex flex-col sm:items-end gap-1"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <span>Next project</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                  <span className="text-lg font-extrabold text-ink group-hover:underline underline-offset-4">
                    {nextProject.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </article>
    </>
  );
};
