import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/src/data/profile';

const NAV_LINKS = [
  { label: 'Work', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const;

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  // Close drawer whenever route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Body scroll lock, Escape handling, and focus management
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const focusTimer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 20);

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setOpen(false);
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = previousOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-vanilla/95 backdrop-blur-md border-b rule">
        <div className="site-container flex items-center justify-between py-3.5 md:py-4 gap-4">
          <NavLink
            to="/"
            className="text-base sm:text-lg font-extrabold tracking-[-0.03em] text-ink whitespace-nowrap hover:opacity-80 transition-opacity"
          >
            {PROFILE.name}
          </NavLink>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-ink after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-ink'
                      : 'text-muted hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center gap-2 min-h-[42px] px-3.5 rounded-full border border-ink/20 text-sm font-bold text-ink hover:bg-cream transition-colors"
          >
            <span>Menu</span>
            <Menu size={16} aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-ink/35 backdrop-blur-xs"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              id="mobile-navigation-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 w-full max-w-xs bg-vanilla border-l rule flex flex-col justify-between p-6 overflow-y-auto shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b rule">
                  <span className="text-base font-extrabold tracking-[-0.03em] text-ink">
                    {PROFILE.name}
                  </span>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-full border border-ink/20 text-ink hover:bg-cream transition-colors"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-2">
                  {[
                    { label: 'Home', to: '/' },
                    ...NAV_LINKS,
                  ].map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3 px-3 rounded-lg text-2xl font-extrabold tracking-[-0.03em] transition-colors ${
                          isActive ? 'bg-cream text-ink' : 'text-ink/80 hover:bg-cream/60 hover:text-ink'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={18} className="text-muted" aria-hidden="true" />
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t rule space-y-2 text-sm">
                <p className="font-semibold text-ink">{PROFILE.location}</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="block text-muted hover:text-ink break-all transition-colors"
                >
                  {PROFILE.email}
                </a>
                {PROFILE.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="block text-muted hover:text-ink transition-colors"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
