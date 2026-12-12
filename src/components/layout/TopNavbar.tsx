import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useCorgi } from '../../context/CorgiContext';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profile';
import { SPRING_PILL } from '../../utils/motion';
import { MaterialIcon } from '../ui/MaterialIcon';
import { Modal } from '../ui/Modal';

const NAV_ITEMS = [
  { to: '/', label: { vi: 'HOME', en: 'HOME' }, end: true },
  { to: '/about', label: { vi: 'ABOUT', en: 'ABOUT' }, end: false },
  { to: '/projects', label: { vi: 'LABS', en: 'LABS' }, end: false },
  { to: '/contact', label: { vi: 'CONTACT', en: 'CONTACT' }, end: false },
] as const;

export function TopNavbar() {
  const { lang, toggleLang, t } = useLanguage();
  const { corgiVisible, toggleCorgi } = useCorgi();
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-2.5 md:static z-40 w-full rounded-full bg-obsidian/90 backdrop-blur-xl border border-light-on-primary/15 glass-surface px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
        {/* Left Hamburger Menu */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
          className="inline-flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-light-on-primary/5 hover:bg-light-on-primary/12 text-dark-on-surface shrink-0 tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
        >
          <MaterialIcon name="menu" className="text-title-md" />
        </button>

        {/* Center Spaced Uppercase Links with Sliding Curved Wave Light Arc */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-around sm:justify-center gap-2 sm:gap-gutter-lg md:gap-gutter-xl flex-1 min-w-0 overflow-x-auto no-scrollbar"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.end ? pathname === item.to : pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={`relative font-label text-label-sm md:text-label-lg uppercase py-2 px-2 shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-dark-on-surface'
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                }`}
              >
                <span className="relative z-10">{t(item.label)}</span>
                {isActive && (
                  <motion.div
                    layoutId="glassos-nav-wave-arc"
                    transition={SPRING_PILL}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-2 -bottom-1.5 flex flex-col items-center"
                  >
                    {/* Soft radial light bloom beneath the active item */}
                    <span className="w-16 h-6 -mb-4 rounded-full bg-ios-blue/40 blur-md" />
                    {/* Curved luminous wave arc SVG */}
                    <svg
                      viewBox="0 0 80 14"
                      fill="none"
                      className="w-full min-w-[68px] h-3.5 overflow-visible"
                    >
                      <defs>
                        <linearGradient id="navWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#0A66D6" stopOpacity="0" />
                          <stop offset="30%" stopColor="#3B82F6" stopOpacity="0.9" />
                          <stop offset="50%" stopColor="#E0F2FE" stopOpacity="1" />
                          <stop offset="70%" stopColor="#3B82F6" stopOpacity="0.9" />
                          <stop offset="100%" stopColor="#0A66D6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2 12 C 20 2, 60 2, 78 12"
                        stroke="url(#navWaveGrad)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.div>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Corgi Toggle + Language Toggle + Portfolio Badge + 3 macOS Dots */}
        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm md:gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={toggleCorgi}
            aria-pressed={corgiVisible}
            aria-label={
              corgiVisible
                ? lang === 'vi'
                  ? 'Tắt Corgi'
                  : 'Hide Corgi'
                : lang === 'vi'
                  ? 'Bật Corgi'
                  : 'Show Corgi'
            }
            title={
              corgiVisible
                ? lang === 'vi'
                  ? 'Corgi đang bật (Bấm để tắt)'
                  : 'Corgi ON (Click to hide)'
                : lang === 'vi'
                  ? 'Corgi đang tắt (Bấm để bật)'
                  : 'Corgi OFF (Click to show)'
            }
            className={`inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full border tactile-press ${
              corgiVisible
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-300 shadow-[0_0_14px_rgba(245,158,11,0.3)]'
                : 'bg-light-on-primary/5 border-light-on-primary/15 text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-light-on-primary/15'
            }`}
          >
            <MaterialIcon name="pets" className="text-body-md" />
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
            className="inline-flex items-center gap-gutter-xs px-gutter-sm md:px-gutter-md py-gutter-xs rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 border border-light-on-primary/15 text-dark-on-surface tactile-press"
          >
            <span className="font-mono text-mono-xs uppercase">
              {lang === 'vi' ? 'VI' : 'EN'}
            </span>
          </button>

          <span
            role="status"
            className="hidden sm:inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-on-primary/10 border border-light-on-primary/15 text-dark-on-surface"
          >
            <span className="font-label text-label-sm uppercase">PORTFOLIO</span>
          </span>

          <div className="hidden md:flex items-center gap-gutter-xs" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-light-on-primary/25 border border-light-on-primary/20" />
            <span className="w-3 h-3 rounded-full bg-light-on-primary/25 border border-light-on-primary/20" />
            <span className="w-3 h-3 rounded-full bg-light-on-primary/40 border border-light-on-primary/30" />
          </div>
        </div>
      </header>

      {/* GlassOS Command / Navigation Drawer Modal */}
      <Modal
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={PROFILE.displayName}
        subtitle={`GLASSOS // ${t(PROFILE.location)}`}
        maxWidthClass="max-w-md"
      >
        <div className="flex flex-col gap-gutter-sm">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-gutter-md py-gutter-sm rounded-2xl border tactile-press ${
                  isActive
                    ? 'bg-ios-blue/20 border-ios-blue text-dark-on-surface'
                    : 'bg-light-on-primary/5 border-light-on-primary/10 text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-light-on-primary/10'
                }`
              }
            >
              <span className="font-label text-label-lg uppercase">{t(item.label)}</span>
              <MaterialIcon name="arrow_forward" className="text-body-md" />
            </NavLink>
          ))}

          <div className="mt-gutter-sm pt-gutter-sm border-t border-light-on-primary/10 flex items-center justify-between">
            <span className="font-mono text-mono-xs text-dark-on-surface-variant uppercase">
              {PROFILE.email}
            </span>
            <button
              type="button"
              onClick={toggleLang}
              className="px-gutter-md py-gutter-xs rounded-full bg-light-on-primary/10 border border-light-on-primary/15 font-mono text-mono-xs text-dark-on-surface uppercase tactile-press"
            >
              {lang === 'vi' ? 'Tiếng Việt → EN' : 'English → VI'}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
