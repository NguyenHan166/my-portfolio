import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EditorDock } from '../components/layout/EditorDock';
import { GlassShell } from '../components/layout/GlassShell';
import { GlassCard } from '../components/ui/GlassCard';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { Modal } from '../components/ui/Modal';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/profile';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import type { ProjectCategory, ProjectItem } from '../data/types';
import {
  EASE_OUT,
  ENTER_DECORATION,
  ENTER_LEAD,
  ENTER_SUPPORT_1,
  SPRING_PILL,
} from '../utils/motion';

const ACCENT_STYLES: Record<
  ProjectItem['accent'],
  { iconBg: string; dot: string; glow: string }
> = {
  blue: {
    iconBg: 'bg-ios-blue/20 border-ios-blue/40 text-sky-300',
    dot: 'bg-ios-blue',
    glow: 'from-ios-blue/20 via-transparent to-transparent',
  },
  green: {
    iconBg: 'bg-ios-green/15 border-ios-green/35 text-ios-green',
    dot: 'bg-ios-green',
    glow: 'from-ios-green/15 via-transparent to-transparent',
  },
  cyan: {
    iconBg: 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300',
    dot: 'bg-cyan-400',
    glow: 'from-cyan-500/15 via-transparent to-transparent',
  },
  amber: {
    iconBg: 'bg-amber-500/15 border-amber-400/35 text-amber-300',
    dot: 'bg-amber-400',
    glow: 'from-amber-500/15 via-transparent to-transparent',
  },
};

export function ProjectsPage() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        activeCategory === 'all' || project.category.includes(activeCategory);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.labCode.toLowerCase().includes(q) ||
        project.description.vi.toLowerCase().includes(q) ||
        project.description.en.toLowerCase().includes(q) ||
        project.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <GlassShell footerText={t(PROFILE.footerCopy.projects)}>
      {(dockActions) => (
        <main id="projects" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          {/* LEFT SIDEBAR DOCK */}
          <motion.div
            {...ENTER_DECORATION}
            className="lg:col-span-1 flex lg:flex-col items-center justify-between gap-gutter-sm"
          >
            <EditorDock {...dockActions} />
          </motion.div>

          {/* FULL-WIDTH 11-COLUMN GLASSOS LABS WORKSPACE */}
          <div className="lg:col-span-11 flex flex-col gap-gutter-md">
            {/* 1. LABS HEADER & FILTER BAR */}
            <motion.section {...ENTER_LEAD} aria-label="Hân's Labs Header">
              <GlassCard
                variant="obsidian"
                className="p-5 md:p-6 flex flex-col gap-4"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <div className="inline-flex items-center gap-2 w-fit px-2.5 py-1 rounded-full bg-ios-blue/15 border border-ios-blue/35">
                      <MaterialIcon name="science" className="text-body-sm text-sky-300" />
                      <span className="font-mono text-mono-xs text-sky-200 uppercase">
                        HÂN&apos;S LABS // R&amp;D PLAYGROUND
                      </span>
                    </div>
                    <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase">
                      {lang === 'vi' ? 'PHÒNG LABS' : "HÂN'S LABS"}
                    </h1>
                    <p className="font-body text-body-md text-dark-on-surface-variant max-w-xl">
                      {lang === 'vi'
                        ? 'Nơi mình thử nghiệm ý tưởng phần mềm, công cụ AI và những sản phẩm nhỏ nhưng chạy thật.'
                        : 'My personal R&D corner for software experiments, AI utilities, and small tools built to run for real.'}
                    </p>
                  </div>

                  {/* Live Search Pill */}
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-light-on-primary/[0.06] border border-light-on-primary/15 text-dark-on-surface-variant focus-within:border-ios-blue focus-within:bg-light-on-primary/[0.09] transition-colors w-full md:w-64 shrink-0">
                    <MaterialIcon name="search" className="text-body-md shrink-0" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={lang === 'vi' ? 'Tìm thử nghiệm...' : 'Search experiments...'}
                      aria-label="Search lab experiments"
                      className="bg-transparent border-none p-0 text-dark-on-surface placeholder:text-dark-on-surface-variant/65 font-body text-body-sm focus:ring-0 focus:outline-none w-full"
                    />
                  </label>
                </div>

                {/* Category Filter Tabs */}
                <div
                  className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-3 border-t border-light-on-primary/10"
                  role="tablist"
                  aria-label="Filter lab experiments"
                >
                  {PROJECT_CATEGORIES.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`relative px-4 py-1.5 rounded-full shrink-0 transition-colors duration-150 tactile-press ${
                          isActive
                            ? 'text-obsidian'
                            : 'bg-light-on-primary/[0.05] hover:bg-light-on-primary/[0.12] text-dark-on-surface-variant hover:text-dark-on-surface border border-light-on-primary/10'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="labs-filter-pill"
                            transition={SPRING_PILL}
                            className="absolute inset-0 rounded-full bg-light-on-primary shadow-md -z-0"
                          />
                        )}
                        <span className="relative z-10 font-label text-label-sm whitespace-nowrap">
                          {t(cat.label)}
                        </span>
                      </button>
                    );
                  })}

                  <span className="ml-auto hidden sm:inline-flex font-mono text-mono-xs text-dark-on-surface-variant shrink-0">
                    {filteredProjects.length} {lang === 'vi' ? 'MẪU THỬ' : 'EXPERIMENTS'}
                  </span>
                </div>
              </GlassCard>
            </motion.section>

            {/* 2. FULL-WIDTH 3-COLUMN LAB SPECIMEN GRID WITH IMAGE PREVIEWS */}
            <motion.section
              {...ENTER_SUPPORT_1}
              aria-label="Lab Experiments Grid"
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredProjects.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="md:col-span-2 xl:col-span-3"
                  >
                    <GlassCard
                      variant="obsidian-soft"
                      className="p-gutter-xl flex flex-col items-center justify-center text-center gap-3 min-h-56"
                    >
                      <MaterialIcon name="science" className="text-headline-lg text-dark-primary" />
                      <p className="font-title text-title-md text-dark-on-surface">
                        {lang === 'vi'
                          ? 'Chưa tìm thấy mẫu thử phù hợp'
                          : 'No matching experiments found'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCategory('all');
                          setSearchQuery('');
                        }}
                        className="px-4 py-1.5 rounded-full bg-ios-blue text-light-on-primary font-label text-label-sm uppercase tactile-press"
                      >
                        {lang === 'vi' ? 'Xem tất cả Labs' : 'Show All Labs'}
                      </button>
                    </GlassCard>
                  </motion.div>
                ) : (
                  filteredProjects.map((project) => {
                    const accent = ACCENT_STYLES[project.accent];

                    return (
                      <motion.div
                        key={project.id}
                        layout
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                        className="flex flex-col"
                      >
                        <GlassCard
                          variant="obsidian"
                          interactive
                          className="group relative flex-1 overflow-hidden flex flex-col justify-between"
                        >
                          {/* Top Full-Bleed Image Preview Stage */}
                          <div className="relative h-44 w-full overflow-hidden bg-obsidian shrink-0">
                            <img
                              src={project.image}
                              alt={project.title}
                              style={{ objectPosition: project.imagePosition ?? '50% 50%' }}
                              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/35"
                            />

                            {/* Top-Left Specimen Status Pill */}
                            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-obsidian/85 backdrop-blur-xl border border-light-on-primary/15 shadow-lg">
                              <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                              <span className="font-mono text-[10px] text-dark-on-surface uppercase">
                                {project.labCode} • {t(project.status)}
                              </span>
                            </div>

                            {/* Top-Right Direct Live Link + Inspect Button */}
                            <div className="absolute top-3 right-3 flex items-center gap-1.5">
                              {project.demoUrl && (
                                <a
                                  href={project.demoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  aria-label={`Open ${project.title} live`}
                                  title={lang === 'vi' ? 'Mở website trực tiếp' : 'Open live site'}
                                  className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-ios-blue/90 hover:bg-ios-blue backdrop-blur-xl text-light-on-primary font-mono text-[10px] uppercase shadow-lg tactile-press"
                                >
                                  <span>Live</span>
                                  <MaterialIcon name="open_in_new" className="text-[13px]" />
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                aria-label={`Inspect ${project.title}`}
                                title={lang === 'vi' ? 'Xem ghi chú Lab' : 'View Lab notes'}
                                className="w-8 h-8 rounded-full bg-obsidian/85 hover:bg-obsidian backdrop-blur-xl border border-light-on-primary/20 text-dark-on-surface flex items-center justify-center shadow-lg transition-colors tactile-press"
                              >
                                <MaterialIcon name="info" className="text-body-sm" />
                              </button>
                            </div>
                          </div>

                          {/* Card Body */}
                          <div className="relative z-10 p-5 flex flex-col justify-between gap-3.5 flex-1">
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${accent.iconBg}`}
                                >
                                  <MaterialIcon name={project.icon} className="text-body-md" />
                                </span>
                                <h2 className="font-headline text-headline-sm text-dark-on-surface uppercase leading-snug">
                                  {project.title}
                                </h2>
                              </div>
                              <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                                {t(project.description)}
                              </p>
                            </div>

                            {/* Bottom Tech Stack + Action Row */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-on-primary/10">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {project.tags.slice(0, 3).map((tag) => (
                                  <span
                                    key={tag}
                                    className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-light-on-primary/[0.07] border border-light-on-primary/12 text-dark-on-surface"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="inline-flex items-center gap-1 font-mono text-mono-xs text-sky-300 hover:text-light-on-primary transition-colors"
                              >
                                <span>{lang === 'vi' ? 'Chi tiết' : 'Details'}</span>
                                <MaterialIcon name="chevron_right" className="text-body-sm" />
                              </button>
                            </div>
                          </div>
                        </GlassCard>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </motion.section>
          </div>

          {/* Lab Experiment Detail Modal */}
          <Modal
            open={Boolean(selectedProject)}
            onClose={() => setSelectedProject(null)}
            title={selectedProject ? selectedProject.title : undefined}
            subtitle={
              selectedProject
                ? `${selectedProject.labCode} • ${t(selectedProject.status)}`
                : undefined
            }
          >
            {selectedProject && (
              <div className="flex flex-col gap-4">
                <div className="w-full h-52 rounded-2xl overflow-hidden border border-light-on-primary/15 bg-obsidian">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    style={{ objectPosition: selectedProject.imagePosition ?? '50% 50%' }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-body text-body-md text-dark-on-surface">
                  {t(selectedProject.description)}
                </p>

                <div className="rounded-2xl bg-light-on-primary/[0.04] border border-light-on-primary/10 p-4 flex flex-col gap-2">
                  <span className="font-mono text-mono-xs text-dark-primary uppercase">
                    {lang === 'vi' ? 'GHI CHÚ PHÒNG LAB' : 'LAB NOTES'}
                  </span>
                  <ul className="flex flex-col gap-2">
                    {selectedProject.highlights.map((h) => (
                      <li
                        key={h.en}
                        className="flex items-start gap-2 font-body text-body-sm text-dark-on-surface-variant"
                      >
                        <MaterialIcon
                          name="check_circle"
                          className="text-body-md text-ios-green shrink-0 mt-0.5"
                        />
                        <span>{t(h)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-mono-xs px-3 py-1 rounded-full bg-light-on-primary/10 border border-light-on-primary/15 text-dark-on-surface"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-light-on-primary/10">
                  {selectedProject.sourceUrl && (
                    <a
                      href={selectedProject.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 border border-light-on-primary/15 text-dark-on-surface font-label text-label-sm uppercase tactile-press"
                    >
                      <MaterialIcon name="code" className="text-body-md" />
                      GitHub
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-ios-blue hover:brightness-110 text-light-on-primary font-label text-label-sm uppercase shadow-lg tactile-press"
                    >
                      <MaterialIcon name="open_in_new" className="text-body-md" />
                      {lang === 'vi' ? 'Trải nghiệm trực tiếp' : 'Open Live'}
                    </a>
                  )}
                </div>
              </div>
            )}
          </Modal>
        </main>
      )}
    </GlassShell>
  );
}
