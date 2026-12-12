import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { EditorDock } from '../components/layout/EditorDock';
import { GlassShell } from '../components/layout/GlassShell';
import { GlassCard } from '../components/ui/GlassCard';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { Modal } from '../components/ui/Modal';
import { SelectionBox } from '../components/ui/SelectionBox';
import { SocialIcon } from '../components/ui/SocialIcon';
import { SystemFlowDiagram } from '../components/ui/SystemFlowDiagram';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_ITEMS } from '../data/gallery';
import { AVATAR_IMAGE, PROFILE } from '../data/profile';
import type { GalleryItem } from '../data/types';
import {
  EASE_IN_OUT,
  EASE_OUT,
  ENTER_DECORATION,
  ENTER_LEAD,
  ENTER_SUPPORT_1,
  ENTER_SUPPORT_2,
  SPRING_PILL,
} from '../utils/motion';

export function HomePage() {
  const { lang, t } = useLanguage();

  const [ccState, setCcState] = useState({
    airplane: false,
    hotspot: true,
    wifi: true,
    bluetooth: true,
  });
  const [flightCount, setFlightCount] = useState(0);
  const [bottomTab, setBottomTab] = useState<'intro' | 'system'>('intro');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const toggleControl = (key: keyof typeof ccState) => {
    setCcState((prev) => ({ ...prev, [key]: !prev[key] }));
    if (key === 'airplane') {
      setFlightCount((c) => c + 1);
    }
  };

  return (
    <GlassShell footerText={t(PROFILE.footerCopy.home)}>
      {(dockActions) => (
        <main id="home" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          {/* 1. LEFT FLOATING VERTICAL DOCK */}
          <motion.div
            {...ENTER_DECORATION}
            className="lg:col-span-1 flex lg:flex-col items-center justify-between gap-gutter-sm"
          >
            <EditorDock {...dockActions} />
          </motion.div>

          {/* 2. CENTER HERO PORTRAIT STAGE */}
          <motion.section
            {...ENTER_LEAD}
            aria-label="Portrait Showcase"
            className="lg:col-span-5 flex flex-col"
          >
            <GlassCard
              variant="solid"
              spotlight={false}
              className="group relative flex-1 min-h-[440px] lg:min-h-[510px] overflow-hidden flex flex-col justify-between"
            >
              <img
                src={AVATAR_IMAGE}
                alt={`${PROFILE.fullName} portrait`}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.025]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-transparent to-obsidian/85"
              />

              {/* Top-Right Status Pill & Weather Widget */}
              <div className="relative z-10 flex items-start justify-end gap-gutter-sm p-gutter-md lg:p-gutter-lg">
                <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-obsidian/80 backdrop-blur-xl border border-light-on-primary/15 shadow-lg text-dark-on-surface">
                  <MaterialIcon
                    name={ccState.airplane ? 'flight' : 'signal_cellular_alt'}
                    className="text-body-md"
                    ariaLabel="Cellular signal"
                  />
                  <MaterialIcon
                    name={ccState.wifi ? 'wifi' : 'wifi_off'}
                    className="text-body-md"
                    ariaLabel="Wi-Fi status"
                  />
                  <MaterialIcon name="battery_full" className="text-body-md" ariaLabel="Battery full" />
                </div>

                <div
                  className="inline-flex items-center justify-center w-12 h-11 md:w-14 md:h-12 rounded-xl bg-light-on-primary/10 backdrop-blur-xl border border-light-on-primary/20 shadow-lg text-dark-on-surface"
                  title={t(PROFILE.location)}
                  aria-label={t(PROFILE.location)}
                >
                  <MaterialIcon name="partly_cloudy_night" className="text-headline-sm" />
                </div>
              </div>

              {/* Lower Half Floating iOS UI Elements */}
              <div className="relative z-10 flex flex-col items-center justify-end gap-gutter-md p-gutter-lg pb-gutter-xl mt-auto">
                <div className="relative inline-flex items-center rounded-xl bg-obsidian/95 backdrop-blur-xl border border-light-on-primary/20 shadow-2xl divide-x divide-light-on-primary/15">
                  <Link
                    to="/about"
                    className="px-gutter-md py-gutter-sm text-dark-on-surface hover:bg-light-on-primary/10 rounded-l-xl tactile-press whitespace-nowrap"
                  >
                    <span className="font-body text-body-sm">
                      {lang === 'vi' ? 'Giới thiệu' : 'About'}
                    </span>
                  </Link>
                  <Link
                    to="/projects"
                    className="px-gutter-md py-gutter-sm text-dark-on-surface hover:bg-light-on-primary/10 tactile-press whitespace-nowrap"
                  >
                    <span className="font-body text-body-sm">
                      {lang === 'vi' ? 'Phòng Labs' : 'Labs'}
                    </span>
                  </Link>
                  <Link
                    to="/contact"
                    className="px-gutter-md py-gutter-sm text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-light-on-primary/10 rounded-r-xl tactile-press whitespace-nowrap"
                  >
                    <span className="font-body text-body-sm">
                      {lang === 'vi' ? 'Liên hệ' : 'Contact'}
                    </span>
                  </Link>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-obsidian border-r border-b border-light-on-primary/20"
                  />
                </div>

                <SelectionBox label={PROFILE.shortName} />

                <div className="inline-flex items-center px-gutter-lg py-gutter-xs rounded-full bg-obsidian/85 backdrop-blur-md border border-light-on-primary/15 shadow-lg">
                  <span className="font-label text-label-sm text-dark-on-surface uppercase">
                    {t(PROFILE.role)}
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.section>

          {/* 3. RIGHT BENTO WIDGET COLUMN */}
          <section
            aria-label="Identity and Micro-Widgets"
            className="lg:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-gutter-md"
          >
            {/* TOP IDENTITY CARD */}
            <motion.div {...ENTER_SUPPORT_1} className="md:col-span-12">
              <GlassCard
                variant="obsidian"
                className="p-5 md:p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center gap-gutter-md lg:gap-gutter-lg"
              >
                <div className="flex flex-col items-center gap-gutter-sm shrink-0">
                  <div className="w-20 h-20 rounded-full p-0.5 bg-gradient-to-tr from-dark-primary/60 to-light-on-primary/20 shadow-lg">
                    <img
                      src={AVATAR_IMAGE}
                      alt={`${PROFILE.displayName} avatar`}
                      className="w-full h-full rounded-full object-cover object-top"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 pt-gutter-xs text-dark-on-surface">
                    {PROFILE.socials.map((social) => (
                      <a
                        key={social.url}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${social.label} ${social.handle}`}
                        title={`${social.label} (${social.handle})`}
                        className="w-7 h-7 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 flex items-center justify-center tactile-press"
                      >
                        <SocialIcon id={social.id} />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm flex-1 min-w-0">
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase whitespace-nowrap">
                    {PROFILE.displayName}
                  </h1>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty max-w-prose">
                    {t(PROFILE.heroBio)}
                  </p>
                  <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                    <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-on-primary/5 border border-light-on-primary/15 font-mono text-mono-xs text-dark-primary uppercase">
                      <MaterialIcon name="location_on" className="text-body-sm" />
                      {t(PROFILE.location)}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* MIDDLE ROW LEFT (6 cols): Authentic iOS 18 Control Center Card */}
            <motion.div
              {...ENTER_SUPPORT_2}
              className="md:col-span-6 rounded-3xl bg-light-on-primary/[0.08] backdrop-blur-xl border border-light-on-primary/15 glass-surface p-4 flex flex-col justify-between gap-3"
            >
              {/* Top Focus / Availability Pill */}
              <div className="rounded-2xl bg-obsidian/75 border border-light-on-primary/12 px-3.5 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-ios-green shadow-[0_0_10px_rgba(52,199,89,0.7)] shrink-0" />
                  <span className="font-title text-body-md font-semibold text-dark-on-surface truncate">
                    {t(PROFILE.availability)}
                  </span>
                </div>
                <span className="font-mono text-[9.5px] px-2 py-0.5 rounded-full bg-ios-green/15 border border-ios-green/30 text-ios-green uppercase shrink-0">
                  LIVE
                </span>
              </div>

              {/* Connectivity Capsule: 4 Perfect Circular iOS Toggles */}
              <div className="rounded-2xl bg-obsidian/75 border border-light-on-primary/12 p-2.5 grid grid-cols-4 gap-2 place-items-center">
                {/* Airplane Mode with Gliding Flight Animation */}
                <button
                  type="button"
                  aria-label="Toggle Airplane Mode"
                  aria-pressed={ccState.airplane}
                  onClick={() => toggleControl('airplane')}
                  className={`relative w-11 h-11 rounded-full overflow-hidden flex items-center justify-center shrink-0 tactile-press ${
                    ccState.airplane
                      ? 'bg-amber-500 text-light-on-primary shadow-[0_0_20px_rgba(245,158,11,0.55)]'
                      : 'bg-light-on-primary/12 text-dark-on-surface hover:bg-light-on-primary/20'
                  }`}
                >
                  <motion.span
                    key={flightCount}
                    initial={flightCount > 0 ? { x: 0, y: 0, rotate: 45, opacity: 1 } : false}
                    animate={
                      flightCount > 0
                        ? {
                            x: [0, 28, -28, 0],
                            y: [0, -28, 28, 0],
                            opacity: [1, 0, 0, 1],
                            rotate: 45,
                          }
                        : { rotate: 45 }
                    }
                    transition={{
                      duration: 0.52,
                      times: [0, 0.45, 0.5, 1],
                      ease: EASE_IN_OUT,
                    }}
                    className="inline-flex items-center justify-center"
                  >
                    <MaterialIcon name="flight" className="text-title-md" />
                  </motion.span>
                </button>

                <button
                  type="button"
                  aria-label="Toggle Personal Hotspot"
                  aria-pressed={ccState.hotspot}
                  onClick={() => toggleControl('hotspot')}
                  className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 tactile-press ${
                    ccState.hotspot
                      ? 'bg-ios-green text-light-on-primary shadow-[0_0_18px_rgba(52,199,89,0.45)] hover:brightness-110'
                      : 'bg-light-on-primary/12 text-dark-on-surface hover:bg-light-on-primary/20'
                  }`}
                >
                  <MaterialIcon name="wifi_tethering" className="text-title-md" />
                </button>

                <button
                  type="button"
                  aria-label="Toggle Wi-Fi"
                  aria-pressed={ccState.wifi}
                  onClick={() => toggleControl('wifi')}
                  className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 tactile-press ${
                    ccState.wifi
                      ? 'bg-light-on-primary/25 text-dark-on-surface'
                      : 'bg-light-on-primary/12 text-dark-on-surface-variant hover:bg-light-on-primary/20'
                  }`}
                >
                  <MaterialIcon name={ccState.wifi ? 'wifi' : 'wifi_off'} className="text-title-md" />
                </button>

                <button
                  type="button"
                  aria-label="Toggle Bluetooth"
                  aria-pressed={ccState.bluetooth}
                  onClick={() => toggleControl('bluetooth')}
                  className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 tactile-press ${
                    ccState.bluetooth
                      ? 'bg-ios-blue text-light-on-primary shadow-[0_0_18px_rgba(10,102,214,0.5)] hover:brightness-110'
                      : 'bg-light-on-primary/12 text-dark-on-surface hover:bg-light-on-primary/20'
                  }`}
                >
                  <MaterialIcon name="bluetooth" className="text-title-md" />
                </button>
              </div>

              {/* Bottom iOS Quick-Launch Tiles */}
              <div className="grid grid-cols-4 gap-2">
                <Link
                  to="/"
                  aria-label="Home quick action"
                  className="rounded-2xl bg-obsidian/70 hover:bg-obsidian border border-light-on-primary/12 py-2 flex flex-col items-center justify-center gap-1 text-dark-on-surface tactile-press"
                >
                  <MaterialIcon name="home" className="text-body-md" />
                  <span className="font-mono text-[9px] text-dark-on-surface-variant uppercase">
                    Home
                  </span>
                </Link>
                <Link
                  to="/about"
                  aria-label="About quick action"
                  className="rounded-2xl bg-obsidian/70 hover:bg-obsidian border border-light-on-primary/12 py-2 flex flex-col items-center justify-center gap-1 text-dark-on-surface tactile-press"
                >
                  <MaterialIcon name="person" className="text-body-md" />
                  <span className="font-mono text-[9px] text-dark-on-surface-variant uppercase">
                    About
                  </span>
                </Link>
                <Link
                  to="/projects"
                  aria-label="Labs quick action"
                  className="rounded-2xl bg-obsidian/70 hover:bg-obsidian border border-light-on-primary/12 py-2 flex flex-col items-center justify-center gap-1 text-dark-on-surface tactile-press"
                >
                  <MaterialIcon name="science" className="text-body-md" />
                  <span className="font-mono text-[9px] text-dark-on-surface-variant uppercase">
                    Labs
                  </span>
                </Link>
                <Link
                  to="/contact"
                  aria-label="Contact quick action"
                  className="rounded-2xl bg-light-on-primary hover:bg-light-on-primary/90 text-obsidian py-2 flex flex-col items-center justify-center gap-1 shadow-md tactile-press"
                >
                  <MaterialIcon name="bolt" className="text-body-md" />
                  <span className="font-mono text-[9px] font-semibold uppercase">
                    {lang === 'vi' ? 'Liên hệ' : 'Ping'}
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* MIDDLE ROW RIGHT (6 cols): iPhone Lock-Screen Style Notification Center */}
            <motion.div
              {...ENTER_SUPPORT_2}
              className="md:col-span-6 rounded-3xl bg-obsidian/85 backdrop-blur-xl border border-light-on-primary/15 glass-surface p-4 flex flex-col gap-2"
            >
              <header className="flex items-center justify-between px-1">
                <span className="font-mono text-mono-xs text-dark-on-surface-variant uppercase">
                  {lang === 'vi' ? 'THÔNG BÁO' : 'NOTIFICATIONS'}
                </span>
                <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-full bg-ios-blue/20 border border-ios-blue/40 font-mono text-[9px] text-dark-primary">
                  4
                </span>
              </header>

              <div className="flex flex-col gap-1.5">
                {(
                  [
                    {
                      id: 'balance',
                      icon: 'account_balance_wallet',
                      iconBg: 'bg-rose-500/20 text-rose-400',
                      title: lang === 'vi' ? 'Biến động số dư' : 'Balance Alert',
                      body: lang === 'vi' ? 'Tình trạng ví: nghèo :))))' : 'Wallet status: broke :))))',
                      time: lang === 'vi' ? 'vừa xong' : 'now',
                    },
                    {
                      id: 'single',
                      icon: 'favorite',
                      iconBg: 'bg-pink-500/20 text-pink-400',
                      title: lang === 'vi' ? 'Trạng thái' : 'Relationship',
                      body: lang === 'vi' ? 'Còn độc thân, nhận kèo cà phê ☕' : 'Still single, open for coffee ☕',
                      time: '2m',
                    },
                    {
                      id: 'growth',
                      icon: 'trending_up',
                      iconBg: 'bg-ios-blue/20 text-sky-400',
                      title: lang === 'vi' ? 'Nâng cấp bản thân' : 'Self Growth',
                      body: lang === 'vi' ? 'Đang phát triển bản thân mỗi ngày' : 'Leveling up skills every day',
                      time: '15m',
                    },
                    {
                      id: 'work',
                      icon: 'bolt',
                      iconBg: 'bg-ios-green/20 text-ios-green',
                      title: lang === 'vi' ? 'Công việc' : 'Work Mode',
                      body: lang === 'vi' ? 'Đang tích cực làm việc & xây dự án' : 'Actively building & shipping',
                      time: '1h',
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => dockActions.notify(`${item.title}: ${item.body}`)}
                    className="w-full rounded-2xl bg-light-on-primary/[0.06] hover:bg-light-on-primary/[0.11] border border-light-on-primary/10 px-2.5 py-1.5 flex items-center gap-2.5 text-left transition-[transform,background-color] duration-150 hover:-translate-y-0.5 tactile-press"
                  >
                    <span
                      className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}
                    >
                      <MaterialIcon name={item.icon} className="text-body-sm" />
                    </span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-title text-[11px] font-semibold text-dark-on-surface leading-tight truncate">
                          {item.title}
                        </span>
                        <span className="font-mono text-[9px] text-dark-on-surface-variant shrink-0">
                          {item.time}
                        </span>
                      </div>
                      <span className="font-body text-[11px] text-dark-on-surface-variant leading-tight truncate">
                        {item.body}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* BOTTOM ROW LEFT: INTRODUCE MYSELF + INTERACTIVE ARCHITECTURE FLOW (Clean — no camera mode strip) */}
            <motion.div {...ENTER_SUPPORT_2} className="md:col-span-9 flex flex-col">
              <GlassCard
                variant="frosted"
                className="flex-1 p-5 flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="inline-flex items-center rounded-full bg-obsidian/70 border border-light-on-primary/15 p-0.5 gap-0.5">
                    {(
                      [
                        { id: 'intro', label: lang === 'vi' ? 'GIỚI THIỆU' : 'INTRO' },
                        { id: 'system', label: lang === 'vi' ? 'TÍNH CÁCH' : 'VIBE OS' },
                      ] as const
                    ).map((tab) => {
                      const active = bottomTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setBottomTab(tab.id)}
                          className={`relative px-gutter-sm py-1 rounded-full font-mono text-mono-xs uppercase whitespace-nowrap transition-colors ${
                            active
                              ? 'text-light-on-primary'
                              : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="home-bottom-tab"
                              transition={SPRING_PILL}
                              className="absolute inset-0 rounded-full bg-ios-blue -z-0"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <Link
                    to="/about"
                    className="font-mono text-mono-xs text-dark-primary hover:text-dark-on-surface uppercase transition-colors whitespace-nowrap shrink-0"
                  >
                    {lang === 'vi' ? 'XEM THÊM →' : 'MORE →'}
                  </Link>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {bottomTab === 'intro' ? (
                    <motion.div
                      key="intro"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: EASE_OUT }}
                      className="flex flex-col sm:flex-row items-start sm:items-center gap-gutter-md my-auto"
                    >
                      <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl overflow-hidden border border-light-on-primary/20 shadow-lg group">
                        <img
                          src={AVATAR_IMAGE}
                          alt={`${PROFILE.displayName} studio`}
                          className="w-full h-full object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="flex flex-col gap-gutter-xs flex-1">
                        <h2 className="font-headline text-headline-sm text-dark-on-surface uppercase">
                          {lang === 'vi' ? 'XÂY PHẦN MỀM & GIẢI PHÁP' : 'SOFTWARE & SOLUTIONS'}
                        </h2>
                        <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                          {t(PROFILE.introduceCopy)}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="system"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: EASE_OUT }}
                      className="my-auto"
                    >
                      <SystemFlowDiagram />
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            </motion.div>

            {/* BOTTOM ROW RIGHT: VERTICAL PHOTO GALLERY STRIP */}
            <motion.aside
              {...ENTER_DECORATION}
              aria-label="Photo Gallery Strip"
              className="md:col-span-3 flex flex-col gap-gutter-sm"
            >
              <div className="w-full py-gutter-xs px-gutter-md rounded-full bg-obsidian border border-light-on-primary/15 shadow-lg flex items-center justify-center gap-1.5">
                <MaterialIcon name="photo_library" className="text-body-sm text-dark-primary" />
                <span className="font-label text-label-sm text-dark-on-surface uppercase">PHOTO</span>
              </div>

              <div className="flex-1 rounded-2xl bg-light-on-primary/[0.08] backdrop-blur-xl border border-light-on-primary/15 glass-surface p-gutter-sm flex flex-row md:flex-col items-center justify-between gap-gutter-sm">
                {GALLERY_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedPhoto(item)}
                    className="group w-full h-16 rounded-xl overflow-hidden border border-light-on-primary/20 hover:border-light-on-primary/50 tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ios-blue"
                    aria-label={t(item.title)}
                  >
                    <img
                      src={item.image}
                      alt={t(item.title)}
                      style={{ objectPosition: item.objectPosition ?? '50% 50%' }}
                      className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
                    />
                  </button>
                ))}
              </div>
            </motion.aside>
          </section>

          {/* Photo Lightbox Modal */}
          <Modal
            open={Boolean(selectedPhoto)}
            onClose={() => setSelectedPhoto(null)}
            title={selectedPhoto ? t(selectedPhoto.title) : undefined}
            subtitle={selectedPhoto ? `CAMERA // ${selectedPhoto.mode}` : undefined}
            maxWidthClass="max-w-lg"
          >
            {selectedPhoto && (
              <div className="flex flex-col gap-gutter-md">
                <div className="w-full max-h-[65vh] rounded-2xl overflow-hidden border border-light-on-primary/15 bg-obsidian flex items-center justify-center">
                  <img
                    src={selectedPhoto.image}
                    alt={t(selectedPhoto.title)}
                    className="w-full max-h-[65vh] object-contain"
                  />
                </div>
                <p className="font-body text-body-md text-dark-on-surface text-center">
                  {t(selectedPhoto.caption)}
                </p>
              </div>
            )}
          </Modal>
        </main>
      )}
    </GlassShell>
  );
}
