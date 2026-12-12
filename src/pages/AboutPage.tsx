import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EditorDock } from '../components/layout/EditorDock';
import { GlassShell } from '../components/layout/GlassShell';
import { GlassCard } from '../components/ui/GlassCard';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { SocialIcon } from '../components/ui/SocialIcon';
import { TechBrandIcon } from '../components/ui/TechBrandIcon';
import { useLanguage } from '../context/LanguageContext';
import { TIMELINE_ITEMS } from '../data/experience';
import { INSPIRATION_TRACKS } from '../data/gallery';
import { AVATAR_IMAGE, PROFILE } from '../data/profile';
import { SKILL_SLIDERS, TOOLKIT_BADGES } from '../data/skills';
import {
  EASE_OUT,
  ENTER_DECORATION,
  ENTER_LEAD,
  ENTER_SUPPORT_1,
  ENTER_SUPPORT_2,
  SPRING_PILL,
} from '../utils/motion';

type TimelineFilter = 'all' | 'experience' | 'education';

export function AboutPage() {
  const { lang, t } = useLanguage();
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILL_SLIDERS[0].id);
  const [timelineFilter, setTimelineFilter] = useState<TimelineFilter>('all');
  const [isPlaying, setIsPlaying] = useState(true);
  const [trackIdx, setTrackIdx] = useState(0);

  const activeSkill = SKILL_SLIDERS.find((s) => s.id === selectedSkillId) ?? SKILL_SLIDERS[0];
  const visibleTimeline =
    timelineFilter === 'all'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.type === timelineFilter);
  const currentTrack = INSPIRATION_TRACKS[trackIdx];

  const nextTrack = () => setTrackIdx((i) => (i + 1) % INSPIRATION_TRACKS.length);
  const prevTrack = () =>
    setTrackIdx((i) => (i - 1 + INSPIRATION_TRACKS.length) % INSPIRATION_TRACKS.length);

  return (
    <GlassShell footerText={t(PROFILE.footerCopy.about)}>
      {(dockActions) => (
        <main id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          {/* LEFT SIDEBAR DOCK */}
          <motion.div
            {...ENTER_DECORATION}
            className="lg:col-span-1 flex lg:flex-col items-center justify-between gap-gutter-sm"
          >
            <EditorDock {...dockActions} />
          </motion.div>

          {/* 1. LEFT/CENTER HERO PROFILE CARD + VISION & STRENGTHS */}
          <motion.section
            {...ENTER_LEAD}
            aria-label="About Profile Card"
            className="lg:col-span-5 flex flex-col gap-gutter-md"
          >
            <GlassCard
              variant="solid"
              spotlight={false}
              className="group relative h-[480px] sm:h-[520px] lg:h-[540px] shrink-0 overflow-hidden flex flex-col justify-between p-gutter-lg"
            >
              <img
                src={AVATAR_IMAGE}
                alt={`Portrait of ${PROFILE.fullName}`}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.025]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/15 to-obsidian/95"
              />

              {/* Top Header */}
              <header className="relative z-10 flex flex-wrap items-start justify-between gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase leading-none">
                    {lang === 'vi' ? 'VỀ TÔI' : 'ABOUT ME'}
                  </h1>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {t(PROFILE.location)} • {lang === 'vi' ? 'Công nghệ, AI & Nội dung số' : 'Tech, AI & Digital Creator'}
                  </p>
                </div>

                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-obsidian/85 backdrop-blur-xl border border-light-on-primary/20 shadow-lg shrink-0">
                  <span className="w-2 h-2 rounded-full bg-ios-green shrink-0" aria-hidden="true" />
                  <span className="font-mono text-mono-xs text-dark-on-surface uppercase whitespace-nowrap">
                    {t(PROFILE.statusBadge)}
                  </span>
                </span>
              </header>

              {/* Layered Bottom Card: Personal Bio + Manifesto + Signature */}
              <div className="relative z-10 mt-auto flex flex-col gap-gutter-sm">
                <p className="font-body text-body-sm text-dark-on-surface/90 text-pretty bg-obsidian/60 backdrop-blur-md rounded-2xl p-gutter-md border border-light-on-primary/10">
                  {t(PROFILE.aboutBio)}
                </p>

                <div className="rounded-2xl bg-obsidian/85 backdrop-blur-xl border border-light-on-primary/20 shadow-2xl p-gutter-md flex items-center justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-mono-xs text-dark-primary uppercase">
                      MANIFESTO // 01
                    </span>
                    <p className="font-title text-title-md text-dark-on-surface uppercase text-balance">
                      {t(PROFILE.manifesto)}
                    </p>
                  </div>

                  <div className="shrink-0 flex flex-col items-end" aria-label="Digital ink signature">
                    <svg
                      className="w-20 h-11 text-dark-on-surface"
                      viewBox="0 0 120 50"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 38 C16 14, 22 10, 20 36 C26 24, 34 18, 36 32 C38 38, 44 20, 48 28 C52 34, 60 16, 66 26 C72 34, 82 22, 92 26 C98 28, 106 20, 112 22" />
                      <path d="M18 42 C42 38, 78 36, 108 38" strokeWidth="1.2" opacity="0.65" />
                    </svg>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* PERSONAL FOCUS & 4 PILLARS (Matching Frosted Glass System) */}
            <GlassCard
              variant="frosted"
              className="flex-1 p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <header className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-headline text-headline-sm text-dark-on-surface uppercase">
                    {lang === 'vi' ? 'GÓC NHÌN & PHONG CÁCH' : 'MINDSET & CRAFT'}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-gutter-sm py-gutter-xs rounded-full bg-obsidian/70 border border-light-on-primary/15 shrink-0">
                    <MaterialIcon name="explore" className="text-body-sm text-dark-primary" />
                    <span className="font-mono text-mono-xs text-dark-on-surface uppercase">
                      {lang === 'vi' ? 'PHƯƠNG CHÂM' : 'ETHOS'}
                    </span>
                  </span>
                </div>
                <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                  {t(PROFILE.vision)}
                </p>
              </header>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROFILE.strengths.map((item, idx) => (
                  <div
                    key={item.title.en}
                    className="group rounded-2xl bg-obsidian/65 hover:bg-obsidian/85 border border-light-on-primary/12 hover:border-ios-blue/45 p-3.5 flex items-start gap-3 transition-[background-color,border-color,transform] duration-150 hover:-translate-y-0.5"
                  >
                    <span className="w-9 h-9 rounded-xl bg-ios-blue/15 border border-ios-blue/30 text-dark-primary group-hover:bg-ios-blue group-hover:text-light-on-primary flex items-center justify-center shrink-0 transition-colors">
                      <MaterialIcon name={item.icon} className="text-body-md" />
                    </span>
                    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-title text-body-sm font-semibold text-dark-on-surface leading-tight">
                          {t(item.title)}
                        </span>
                        <span className="font-mono text-[9.5px] text-dark-on-surface-variant shrink-0">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="font-body text-[11.5px] text-dark-on-surface-variant leading-snug">
                        {t(item.desc)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-gutter-sm border-t border-light-on-primary/10 flex items-center justify-between gap-2">
                <span className="font-mono text-mono-xs text-dark-primary uppercase">
                  {lang === 'vi' ? 'NGUYÊN TẮC LÀM VIỆC' : 'WORK PRINCIPLE'}
                </span>
                <span className="font-mono text-mono-xs text-dark-on-surface-variant">
                  {lang === 'vi' ? 'Thực tế • Gọn gàng • Bền vững' : 'Practical • Clean • Built to last'}
                </span>
              </div>
            </GlassCard>
          </motion.section>

          {/* RIGHT BENTO COLUMN */}
          <section
            aria-label="Capabilities, Timeline, Music and Socials"
            className="lg:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-gutter-md"
          >
            {/* 2. PERSONAL CAPABILITIES & DAILY TOOLKIT (Modern 2x2 Bento Tiles — Zero % Bars) */}
            <motion.div {...ENTER_SUPPORT_1} className="md:col-span-12">
              <GlassCard variant="frosted" className="p-gutter-lg flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-headline text-headline-sm text-dark-on-surface uppercase">
                      {lang === 'vi' ? 'NĂNG LỰC & CÔNG CỤ' : 'WHAT I DO & TOOLKIT'}
                    </h2>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">
                      {lang === 'vi'
                        ? 'Chọn từng lĩnh vực để xem các công việc & công cụ tôi sử dụng'
                        : 'Select any focus area to explore my workflow & tools'}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-obsidian/70 border border-light-on-primary/15 shrink-0">
                    <MaterialIcon name="layers" className="text-body-sm text-dark-primary" />
                    <span className="font-label text-label-sm text-dark-on-surface uppercase">
                      4 MẢNG
                    </span>
                  </span>
                </header>

                {/* 2x2 Interactive Bento Capability Tiles (No % bars) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SKILL_SLIDERS.map((skill, idx) => {
                    const isSelected = skill.id === activeSkill.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setSelectedSkillId(skill.id)}
                        className={`relative rounded-2xl p-3.5 text-left flex items-start gap-3 transition-[background-color,border-color,transform] duration-150 tactile-press focus-visible:outline-none ${
                          isSelected
                            ? 'bg-obsidian/90 border border-ios-blue/70 shadow-[0_8px_28px_rgba(10,102,214,0.22)]'
                            : 'bg-obsidian/55 hover:bg-obsidian/75 border border-light-on-primary/10 hover:border-light-on-primary/25'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="about-capability-ring"
                            transition={SPRING_PILL}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-ios-blue/80"
                          />
                        )}
                        <span
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                            isSelected
                              ? 'bg-ios-blue text-light-on-primary border-dark-primary/40 shadow-md'
                              : 'bg-light-on-primary/10 text-dark-primary border-light-on-primary/10'
                          }`}
                        >
                          <MaterialIcon name={skill.icon} className="text-title-md" />
                        </span>
                        <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-title text-body-md font-semibold text-dark-on-surface leading-tight">
                              {t(skill.label)}
                            </span>
                            <span className="font-mono text-mono-xs text-dark-on-surface-variant shrink-0">
                              0{idx + 1}
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-dark-on-surface-variant leading-snug">
                            {t(skill.summary)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Pillar Detail Chips (Smooth crossfade) */}
                <div className="px-gutter-md py-gutter-sm rounded-2xl bg-obsidian/70 border border-light-on-primary/10 min-h-[44px] flex items-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeSkill.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: EASE_OUT }}
                      className="flex flex-wrap items-center gap-gutter-xs"
                    >
                      <span className="font-mono text-mono-xs text-dark-primary uppercase mr-gutter-xs">
                        {activeSkill.shortLabel}:
                      </span>
                      {activeSkill.details.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-mono-xs px-gutter-sm py-gutter-xs rounded-full bg-light-on-primary/10 text-dark-on-surface"
                        >
                          {item}
                        </span>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Daily Toolkit Real Full-Color Brand Icons */}
                <div className="pt-gutter-sm border-t border-light-on-primary/10 flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-dark-on-surface-variant uppercase">
                    TOOLKIT
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {TOOLKIT_BADGES.map((tool) => (
                      <div
                        key={tool.id}
                        title={`${tool.name} • ${tool.category}`}
                        className="w-10 h-10 rounded-xl bg-gradient-to-b from-light-on-primary/15 to-obsidian/90 border border-light-on-primary/20 hover:border-light-on-primary/45 shadow-lg flex items-center justify-center transition-[transform,border-color] duration-150 hover:-translate-y-0.5"
                      >
                        <TechBrandIcon id={tool.id} className="w-5 h-5" />
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* 3. CLEAN TIMELINE (No long descriptions — crisp & scannable) */}
            <motion.div {...ENTER_SUPPORT_2} className="md:col-span-7 flex flex-col">
              <GlassCard
                variant="obsidian-soft"
                className="flex-1 p-gutter-lg flex flex-col gap-gutter-md"
              >
                <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <h2 className="font-headline text-headline-sm text-dark-on-surface uppercase">
                    {lang === 'vi' ? 'HÀNH TRÌNH' : 'TIMELINE'}
                  </h2>
                  <div className="inline-flex items-center rounded-full bg-light-on-primary/5 border border-light-on-primary/10 p-0.5 gap-0.5 shrink-0">
                    {(
                      [
                        { id: 'all', label: lang === 'vi' ? 'TẤT CẢ' : 'ALL' },
                        { id: 'experience', label: lang === 'vi' ? 'LÀM VIỆC' : 'WORK' },
                        { id: 'education', label: lang === 'vi' ? 'HỌC VẤN' : 'EDU' },
                      ] as const
                    ).map((tab) => {
                      const active = timelineFilter === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setTimelineFilter(tab.id)}
                          className={`relative px-2 py-1 rounded-full font-mono text-mono-xs uppercase whitespace-nowrap transition-colors ${
                            active
                              ? 'text-light-on-primary'
                              : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="about-timeline-tab"
                              transition={SPRING_PILL}
                              className="absolute inset-0 rounded-full bg-ios-blue -z-0"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </header>

                <div className="relative flex flex-col gap-gutter-sm pl-gutter-md border-l border-light-on-primary/20">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visibleTimeline.map((item) => {
                      const dotColor =
                        item.accent === 'blue'
                          ? 'bg-ios-blue'
                          : item.accent === 'secondary'
                            ? 'bg-dark-secondary'
                            : 'bg-dark-outline';
                      return (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="relative rounded-2xl bg-light-on-primary/5 border border-light-on-primary/10 px-gutter-md py-gutter-sm flex flex-col gap-1"
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[21px] top-4 w-2.5 h-2.5 rounded-full ${dotColor} ring-4 ring-obsidian`}
                          />
                          <div className="flex items-center justify-between gap-gutter-xs">
                            <span className="font-mono text-mono-xs text-dark-primary uppercase tabular-nums">
                              {t(item.period)}
                            </span>
                            <span className="font-mono text-mono-xs text-dark-on-surface-variant uppercase">
                              {item.type === 'experience' ? 'WORK' : 'EDU'}
                            </span>
                          </div>
                          <p className="font-title text-body-sm font-semibold text-dark-on-surface leading-snug">
                            {t(item.role)}
                          </p>
                          <p className="font-body text-body-sm text-dark-on-surface-variant leading-snug">
                            {t(item.organization)}
                          </p>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </GlassCard>
            </motion.div>

            {/* 4. RIGHT STACK: CLEAN MUSIC PLAYER + FUN "FIND ME AROUND" SOCIAL HUB */}
            <motion.div {...ENTER_SUPPORT_2} className="md:col-span-5 flex flex-col gap-gutter-md">
              {/* Pure Music / Vibe Card (no tech interest tags) */}
              <GlassCard
                variant="frosted"
                className="p-gutter-lg flex flex-col justify-start gap-gutter-md"
              >
                <header className="flex items-center justify-between gap-gutter-xs">
                  <span className="font-mono text-mono-xs text-dark-on-surface-variant uppercase">
                    NOW PLAYING // VIBE
                  </span>
                  <MaterialIcon name="graphic_eq" className="text-body-md text-ios-green" />
                </header>

                <div className="flex items-center gap-gutter-sm">
                  <div className="w-12 h-12 shrink-0 rounded-xl overflow-hidden border border-light-on-primary/20 shadow-lg">
                    <img
                      src={currentTrack.cover}
                      alt={currentTrack.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                    <span className="font-title text-body-md font-semibold text-dark-on-surface leading-tight">
                      {currentTrack.title}
                    </span>
                    <span className="font-body text-body-sm text-dark-on-surface-variant leading-tight">
                      {currentTrack.artist}
                    </span>
                    <div className="flex items-end gap-gutter-xs h-3.5 pt-0.5" aria-hidden="true">
                      <span
                        className={`w-1 h-2.5 rounded-full bg-dark-primary ${isPlaying ? 'animate-eq-1' : ''}`}
                      />
                      <span
                        className={`w-1 h-4 rounded-full bg-ios-blue ${isPlaying ? 'animate-eq-2' : ''}`}
                      />
                      <span
                        className={`w-1 h-3 rounded-full bg-dark-primary ${isPlaying ? 'animate-eq-3' : ''}`}
                      />
                      <span
                        className={`w-1 h-4 rounded-full bg-dark-on-surface ${isPlaying ? 'animate-eq-4' : ''}`}
                      />
                      <span
                        className={`w-1 h-2 rounded-full bg-dark-primary ${isPlaying ? 'animate-eq-2' : ''}`}
                      />
                      <span
                        className={`w-1 h-3.5 rounded-full bg-ios-blue ${isPlaying ? 'animate-eq-1' : ''}`}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-gutter-md py-gutter-xs rounded-2xl bg-obsidian/70 border border-light-on-primary/10">
                  <button
                    type="button"
                    onClick={prevTrack}
                    aria-label="Previous track"
                    className="text-dark-on-surface-variant hover:text-dark-on-surface tactile-press"
                  >
                    <MaterialIcon name="skip_previous" className="text-title-md" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="w-9 h-9 rounded-full bg-light-on-primary text-obsidian flex items-center justify-center shadow-lg tactile-press"
                  >
                    <MaterialIcon
                      name={isPlaying ? 'pause' : 'play_arrow'}
                      className="text-title-md"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={nextTrack}
                    aria-label="Next track"
                    className="text-dark-on-surface-variant hover:text-dark-on-surface tactile-press"
                  >
                    <MaterialIcon name="skip_next" className="text-title-md" />
                  </button>
                </div>
              </GlassCard>

              {/* FUN PERSONAL "FIND ME AROUND" SOCIAL HUB */}
              <GlassCard
                variant="obsidian-soft"
                className="flex-1 p-gutter-lg flex flex-col justify-start gap-gutter-sm"
              >
                <header className="flex items-center justify-between gap-gutter-xs pb-gutter-xs">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-mono-xs text-dark-primary uppercase">
                      {lang === 'vi' ? 'TÌM TÔI Ở ĐÂY' : 'FIND ME AROUND'}
                    </span>
                    <span className="font-body text-body-sm text-dark-on-surface-variant">
                      {lang === 'vi' ? 'Ghé chơi & kết nối nhé' : 'Drop by & say hi'}
                    </span>
                  </div>
                  <MaterialIcon name="alternate_email" className="text-body-md text-ios-blue" />
                </header>

                <div className="flex flex-col gap-2">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.url}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group rounded-2xl bg-light-on-primary/5 hover:bg-light-on-primary/10 border border-light-on-primary/10 hover:border-light-on-primary/25 px-3 py-2 flex items-center justify-between gap-2 transition-[transform,background-color,border-color] duration-150 hover:-translate-y-0.5 tactile-press"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-full bg-obsidian/80 border border-light-on-primary/15 text-dark-on-surface flex items-center justify-center shrink-0">
                          <SocialIcon id={social.id} className="w-3.5 h-3.5 fill-current" />
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="font-title text-body-sm font-semibold text-dark-on-surface leading-tight truncate">
                            {social.label}
                          </span>
                          <span className="font-mono text-mono-xs text-dark-on-surface-variant leading-tight truncate">
                            {social.handle}
                          </span>
                        </div>
                      </div>
                      <MaterialIcon
                        name="arrow_outward"
                        className="text-body-sm text-dark-on-surface-variant group-hover:text-ios-blue transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      />
                    </a>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </section>
        </main>
      )}
    </GlassShell>
  );
}
