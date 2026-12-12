import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EditorDock } from '../components/layout/EditorDock';
import { GlassShell } from '../components/layout/GlassShell';
import { GlassCard } from '../components/ui/GlassCard';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { Modal } from '../components/ui/Modal';
import { SocialIcon } from '../components/ui/SocialIcon';
import { useLanguage } from '../context/LanguageContext';
import { AVATAR_IMAGE, PROFILE } from '../data/profile';
import {
  EASE_OUT,
  ENTER_DECORATION,
  ENTER_LEAD,
  ENTER_SUPPORT_1,
  ENTER_SUPPORT_2,
  SPRING_PILL,
} from '../utils/motion';
import { downloadVCard, openPrintableResume } from '../utils/vcard';

const TOPICS = [
  { id: 'software', label: { vi: 'Xây phần mềm', en: 'Software' } },
  { id: 'ai-dx', label: { vi: 'AI & Chuyển đổi số', en: 'AI & Digital' } },
  { id: 'content', label: { vi: 'Nội dung số', en: 'Content' } },
  { id: 'coffee', label: { vi: 'Cà phê giao lưu ☕', en: 'Coffee Chat ☕' } },
] as const;

function formatVietnamTime(): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '21:30';
  }
}

export function ContactPage() {
  const { lang, t } = useLanguage();
  const [selectedTopic, setSelectedTopic] = useState<(typeof TOPICS)[number]['id']>('software');
  const [from, setFrom] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [vcardOpen, setVcardOpen] = useState(false);
  const [mapTheme, setMapTheme] = useState<'dark' | 'light'>('light');
  const [currentTime, setCurrentTime] = useState(formatVietnamTime);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentTime(formatVietnamTime());
    }, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopy = async (
    field: 'email' | 'phone',
    value: string,
    notify: (m: string) => void
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      notify(lang === 'vi' ? `Đã sao chép: ${value}` : `Copied: ${value}`);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      notify(value);
    }
  };

  const handleSubmit = (e: FormEvent, notify: (m: string) => void) => {
    e.preventDefault();
    const topicObj = TOPICS.find((item) => item.id === selectedTopic) ?? TOPICS[0];
    const mailtoSubject = encodeURIComponent(`[${t(topicObj.label)}] Liên hệ từ ${from}`);
    const mailtoBody = encodeURIComponent(`Người gửi: ${from}\nChủ đề: ${t(topicObj.label)}\n\n${message}`);
    setSent(true);
    notify(
      lang === 'vi'
        ? 'Đã mở ứng dụng gửi mail — mình phản hồi trong ~2 giờ nhé!'
        : 'Mail composer opened — I usually reply within ~2 hours!'
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setFrom('');
    setMessage('');
  };

  return (
    <GlassShell footerText={t(PROFILE.footerCopy.contact)}>
      {(dockActions) => (
        <main id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          {/* LEFT SIDEBAR DOCK */}
          <motion.div
            {...ENTER_DECORATION}
            className="lg:col-span-1 flex lg:flex-col items-center justify-between gap-gutter-sm"
          >
            <EditorDock {...dockActions} />
          </motion.div>

          {/* 1. LEFT FOCAL POINT (6 cols): CLEAN TOPIC-GUIDED MESSAGE COMPOSER */}
          <motion.section
            {...ENTER_LEAD}
            aria-label="Send a Message"
            className="lg:col-span-6 flex flex-col"
          >
            <GlassCard
              variant="obsidian"
              className="flex-1 p-6 md:p-gutter-xl flex flex-col justify-between gap-6"
            >
              {/* Top Status Bar + Display Heading */}
              <header className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-on-primary/5 border border-light-on-primary/12">
                    <span className="w-2 h-2 rounded-full bg-ios-green shadow-[0_0_8px_rgba(52,199,89,0.7)]" />
                    <span className="font-mono text-mono-xs text-dark-on-surface uppercase tabular-nums">
                      {t(PROFILE.location)} • {currentTime} ({PROFILE.timezoneLabel})
                    </span>
                  </span>

                  <span className="font-mono text-mono-xs text-dark-primary uppercase">
                    {t(PROFILE.replyTime)}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 pt-1">
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase">
                    {lang === 'vi' ? 'KẾT NỐI VỚI HÂN' : "LET'S TALK"}
                  </h1>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty max-w-lg">
                    {lang === 'vi'
                      ? 'Có ý tưởng phần mềm, dự án chuyển đổi số hay đơn giản là rủ nhau đi cà phê? Chọn chủ đề và nhắn cho mình nhé.'
                      : 'Got a software idea, collaboration, or just want to grab a coffee? Pick a topic and drop a note below.'}
                  </p>
                </div>
              </header>

              {/* Interactive Topic Pills with Sliding Spring Highlight */}
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-dark-on-surface-variant uppercase">
                  {lang === 'vi' ? 'BẠN MUỐN TRAO ĐỔI VỀ:' : 'TOPIC:'}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {TOPICS.map((topic) => {
                    const active = selectedTopic === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopic(topic.id)}
                        className={`relative px-3.5 py-1.5 rounded-full font-body text-body-sm font-medium transition-colors duration-150 tactile-press ${
                          active
                            ? 'text-light-on-primary'
                            : 'bg-light-on-primary/[0.06] hover:bg-light-on-primary/[0.12] border border-light-on-primary/12 text-dark-on-surface-variant hover:text-dark-on-surface'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="contact-topic-pill"
                            transition={SPRING_PILL}
                            className="absolute inset-0 rounded-full bg-ios-blue shadow-[0_6px_18px_rgba(10,102,214,0.4)] -z-0"
                          />
                        )}
                        <span className="relative z-10">{t(topic.label)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean Streamlined Form */}
              <form
                onSubmit={(e) => handleSubmit(e, dockActions.notify)}
                className="flex flex-col gap-4 flex-1"
              >
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-mono-xs text-dark-on-surface-variant uppercase">
                    {lang === 'vi' ? 'TÊN HOẶC EMAIL CỦA BẠN' : 'YOUR NAME OR EMAIL'}
                  </span>
                  <input
                    type="text"
                    required
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder={lang === 'vi' ? 'Ví dụ: Minh • minh@gmail.com' : 'e.g. Alex • alex@email.com'}
                    className="w-full rounded-2xl bg-light-on-primary/[0.05] border border-light-on-primary/15 px-4 py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant/55 focus:border-ios-blue focus:bg-light-on-primary/[0.08] focus:ring-1 focus:ring-ios-blue focus:outline-none transition-colors"
                  />
                </label>

                <label className="flex flex-col gap-1.5 flex-1">
                  <span className="font-mono text-mono-xs text-dark-on-surface-variant uppercase">
                    {lang === 'vi' ? 'LỜI NHẮN' : 'MESSAGE'}
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'vi'
                        ? 'Kể mình nghe ý tưởng hoặc điều bạn đang cần nhé...'
                        : 'Tell me about your idea or what you are building...'
                    }
                    className="w-full flex-1 min-h-[120px] rounded-2xl bg-light-on-primary/[0.05] border border-light-on-primary/15 px-4 py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant/55 focus:border-ios-blue focus:bg-light-on-primary/[0.08] focus:ring-1 focus:ring-ios-blue focus:outline-none resize-none transition-colors"
                  />
                </label>

                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 pt-1">
                  <span className="font-mono text-mono-xs text-dark-on-surface-variant flex items-center gap-1.5 min-w-0">
                    <MaterialIcon name="verified_user" className="text-body-sm text-ios-green shrink-0" />
                    <span className="truncate">
                      {sent
                        ? lang === 'vi'
                          ? 'Đã mở ứng dụng gửi mail'
                          : 'Mail composer opened'
                        : lang === 'vi'
                          ? 'Gửi trực tiếp tới hộp thư cá nhân'
                          : 'Direct to my personal inbox'}
                    </span>
                  </span>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ios-blue text-light-on-primary shadow-[0_12px_30px_rgba(10,102,214,0.45)] hover:brightness-110 tactile-press shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  >
                    <span className="font-label text-label-sm uppercase">
                      {lang === 'vi' ? 'GỬI TIN NHẮN' : 'SEND MESSAGE'}
                    </span>
                    <MaterialIcon name="arrow_forward" className="text-body-md" />
                  </button>
                </div>
              </form>
            </GlassCard>
          </motion.section>

          {/* 2. RIGHT COLUMN (5 cols): ONLY 2 SPACIOUS, BALANCED CARDS */}
          <section
            aria-label="Direct Contact Pass and Location Map"
            className="lg:col-span-5 flex flex-col gap-gutter-md"
          >
            {/* CARD A: APPLE WALLET DIGITAL PASS (Identity + Direct Copy + vCard/CV + Social Dock) */}
            <motion.div {...ENTER_SUPPORT_1}>
              <GlassCard variant="frosted" className="p-5 md:p-6 flex flex-col gap-4">
                {/* Identity Row + Quick Save Actions */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-14 h-14 rounded-2xl p-0.5 bg-gradient-to-tr from-ios-blue to-light-on-primary/30 shadow-lg shrink-0">
                      <img
                        src={AVATAR_IMAGE}
                        alt={`${PROFILE.displayName} avatar`}
                        className="w-full h-full rounded-[14px] object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <h2 className="font-headline text-headline-sm text-dark-on-surface uppercase leading-tight truncate">
                        {PROFILE.displayName}
                      </h2>
                      <p className="font-body text-body-sm text-dark-on-surface-variant truncate">
                        {t(PROFILE.roleSubtitle)}
                      </p>
                    </div>
                  </div>

                  {/* Sleek vCard & CV Action Pills */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setVcardOpen(true)}
                      title={lang === 'vi' ? 'Mở thẻ danh thiếp vCard' : 'Open Digital vCard'}
                      aria-label="Download vCard"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian/85 hover:bg-ios-blue/20 border border-light-on-primary/20 hover:border-ios-blue/60 text-dark-on-surface font-label text-label-sm shadow-md tactile-press"
                    >
                      <MaterialIcon name="badge" className="text-body-sm text-sky-300" />
                      <span>vCard</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        openPrintableResume(lang);
                        dockActions.notify(
                          lang === 'vi' ? 'Đã mở bản CV chuẩn A4' : 'Opened A4 printable CV'
                        );
                      }}
                      title={lang === 'vi' ? 'Xem & Tải CV chuẩn A4' : 'View & Download A4 CV'}
                      aria-label="Download CV"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-ios-blue to-sky-500 hover:brightness-110 text-light-on-primary font-label text-label-sm shadow-[0_6px_18px_rgba(10,102,214,0.4)] tactile-press"
                    >
                      <MaterialIcon name="description" className="text-body-sm" />
                      <span>CV</span>
                    </button>
                  </div>
                </div>

                {/* One-Tap Copy Contact Rows */}
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE.email, dockActions.notify)}
                    className="group w-full rounded-2xl bg-obsidian/75 hover:bg-obsidian border border-light-on-primary/12 hover:border-ios-blue/45 px-3.5 py-2.5 flex items-center justify-between gap-3 transition-[background-color,border-color] duration-150 tactile-press"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-ios-blue/15 text-dark-primary flex items-center justify-center shrink-0">
                        <MaterialIcon name="mail" className="text-body-md" />
                      </span>
                      <span className="font-mono text-body-sm text-dark-on-surface truncate">
                        {PROFILE.email}
                      </span>
                    </span>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copiedField === 'email' ? 'check' : 'copy'}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.14, ease: EASE_OUT }}
                        className="shrink-0"
                      >
                        <MaterialIcon
                          name={copiedField === 'email' ? 'check' : 'content_copy'}
                          className={`text-body-md ${
                            copiedField === 'email' ? 'text-ios-green' : 'text-dark-on-surface-variant group-hover:text-dark-on-surface'
                          }`}
                        />
                      </motion.span>
                    </AnimatePresence>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE.phone, dockActions.notify)}
                    className="group w-full rounded-2xl bg-obsidian/75 hover:bg-obsidian border border-light-on-primary/12 hover:border-ios-blue/45 px-3.5 py-2.5 flex items-center justify-between gap-3 transition-[background-color,border-color] duration-150 tactile-press"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-ios-green/15 text-ios-green flex items-center justify-center shrink-0">
                        <MaterialIcon name="call" className="text-body-md" />
                      </span>
                      <span className="font-mono text-body-sm text-dark-on-surface tabular-nums truncate">
                        {PROFILE.phone}
                      </span>
                    </span>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copiedField === 'phone' ? 'check' : 'copy'}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.14, ease: EASE_OUT }}
                        className="shrink-0"
                      >
                        <MaterialIcon
                          name={copiedField === 'phone' ? 'check' : 'content_copy'}
                          className={`text-body-md ${
                            copiedField === 'phone' ? 'text-ios-green' : 'text-dark-on-surface-variant group-hover:text-dark-on-surface'
                          }`}
                        />
                      </motion.span>
                    </AnimatePresence>
                  </button>
                </div>

                {/* Clean 5-Icon Social Dock */}
                <div className="pt-3 border-t border-light-on-primary/10 grid grid-cols-5 gap-2">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.url}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      title={`${social.label} (${social.handle})`}
                      aria-label={`${social.label} ${social.handle}`}
                      className="rounded-2xl bg-obsidian/65 hover:bg-obsidian border border-light-on-primary/12 hover:border-light-on-primary/30 py-2.5 flex flex-col items-center justify-center gap-1 text-dark-on-surface transition-[transform,background-color,border-color] duration-150 hover:-translate-y-0.5 tactile-press"
                    >
                      <SocialIcon id={social.id} className="w-4 h-4 fill-current" />
                      <span className="font-mono text-[9px] text-dark-on-surface-variant truncate max-w-full px-1">
                        {social.label === 'TikTok Shop' ? 'Shop' : social.label}
                      </span>
                    </a>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* CARD B: SPACIOUS INTERACTIVE MAP OF HẢI ANH, VIỆT NAM */}
            <motion.div {...ENTER_SUPPORT_2} className="flex-1 flex flex-col">
              <GlassCard
                variant="solid"
                spotlight={false}
                className="relative flex-1 min-h-[250px] overflow-hidden flex flex-col justify-between"
              >
                <iframe
                  title="Bản đồ Hải Anh, Việt Nam"
                  src="https://maps.google.com/maps?q=H%E1%BA%A3i%20Anh,%20H%E1%BA%A3i%20H%E1%BA%ADu,%20Nam%20%C4%90%E1%BB%8Bnh,%20Vietnam&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className={`absolute inset-0 w-full h-full border-0 transition-[filter,opacity] duration-200 ${
                    mapTheme === 'dark'
                      ? 'filter invert-[92%] hue-rotate-180 saturate-[85%] contrast-[95%] opacity-85 hover:opacity-95'
                      : 'opacity-95 hover:opacity-100'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${
                    mapTheme === 'dark'
                      ? 'from-obsidian/65 via-transparent to-obsidian/80'
                      : 'from-obsidian/35 via-transparent to-obsidian/55'
                  }`}
                />

                {/* Top-Right Compact Controls (Light/Dark + Open Maps) */}
                <div className="pointer-events-none relative z-10 p-3.5 flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMapTheme((m) => (m === 'dark' ? 'light' : 'dark'))}
                    aria-label={
                      mapTheme === 'dark'
                        ? 'Chuyển bản đồ sang Light mode'
                        : 'Chuyển bản đồ sang Dark mode'
                    }
                    title={mapTheme === 'dark' ? 'Chuyển sang Sáng' : 'Chuyển sang Tối'}
                    className="pointer-events-auto inline-flex items-center justify-center w-8 h-8 rounded-full bg-obsidian/85 hover:bg-obsidian backdrop-blur-xl border border-light-on-primary/15 text-dark-on-surface shadow-lg tactile-press"
                  >
                    <MaterialIcon
                      name={mapTheme === 'dark' ? 'light_mode' : 'dark_mode'}
                      className="text-body-sm text-amber-300"
                    />
                  </button>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=H%E1%BA%A3i+Anh,+H%E1%BA%A3i+H%E1%BA%ADu,+Nam+%C4%90%E1%BB%8Bnh,+Vietnam"
                    target="_blank"
                    rel="noreferrer"
                    className="pointer-events-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-obsidian/85 hover:bg-obsidian backdrop-blur-xl border border-light-on-primary/15 text-dark-on-surface font-mono text-mono-xs uppercase shadow-lg tactile-press"
                  >
                    <span>{lang === 'vi' ? 'MỞ MAPS' : 'OPEN MAP'}</span>
                    <MaterialIcon name="open_in_new" className="text-body-sm text-dark-primary" />
                  </a>
                </div>

                {/* Bottom-Left Clean Location Badge */}
                <div className="pointer-events-none relative z-10 p-3.5 pt-0">
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-obsidian/90 backdrop-blur-xl border border-light-on-primary/15 shadow-xl">
                    <span className="w-7 h-7 rounded-full bg-ios-blue text-light-on-primary flex items-center justify-center shrink-0">
                      <MaterialIcon name="location_on" className="text-body-sm" />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-title text-body-sm font-semibold text-dark-on-surface leading-tight">
                        {t(PROFILE.location)}
                      </span>
                      <span className="font-mono text-[9.5px] text-dark-on-surface-variant leading-tight">
                        Hải Hậu, Nam Định
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </section>
          {/* Apple Wallet Digital vCard Pass Modal */}
          <Modal
            open={vcardOpen}
            onClose={() => setVcardOpen(false)}
            title={PROFILE.fullName}
            subtitle="DIGITAL VCARD // APPLE WALLET PASS"
            maxWidthClass="max-w-md"
          >
            <div className="flex flex-col gap-4">
              {/* Metallic Glass Pass Card */}
              <div className="relative rounded-3xl bg-gradient-to-br from-[#162238] via-obsidian to-[#111926] border border-ios-blue/35 p-5 overflow-hidden shadow-[0_20px_50px_rgba(10,102,214,0.25)] flex flex-col gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-12 w-44 h-44 rounded-full bg-ios-blue/25 blur-3xl"
                />

                <div className="relative z-10 flex items-center gap-3.5">
                  <div className="w-16 h-16 rounded-2xl p-0.5 bg-gradient-to-tr from-ios-blue via-cyan-400 to-ios-green shadow-lg shrink-0">
                    <img
                      src={AVATAR_IMAGE}
                      alt={PROFILE.fullName}
                      className="w-full h-full rounded-[14px] object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-mono text-[10px] text-sky-300 uppercase">
                      HẢI ANH, VIỆT NAM
                    </span>
                    <span className="font-headline text-headline-sm text-dark-on-surface uppercase truncate">
                      {PROFILE.fullName}
                    </span>
                    <span className="font-body text-body-sm text-dark-on-surface-variant truncate">
                      {t(PROFILE.roleSubtitle)}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 grid grid-cols-1 gap-2 pt-3 border-t border-light-on-primary/10 font-mono text-body-sm text-dark-on-surface">
                  <div className="flex items-center gap-2">
                    <MaterialIcon name="mail" className="text-body-md text-sky-300" />
                    <span className="truncate">{PROFILE.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MaterialIcon name="call" className="text-body-md text-ios-green" />
                    <span className="tabular-nums">{PROFILE.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MaterialIcon name="work" className="text-body-md text-amber-300" />
                    <span className="font-body text-body-sm truncate">
                      Phòng VH-XH xã Minh Thái • CĐS &amp; ĐMST
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    downloadVCard();
                    dockActions.notify('Đã tải danh bạ Nguyen-Van-Han.vcf');
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-ios-blue hover:brightness-110 text-light-on-primary font-label text-label-sm uppercase shadow-[0_10px_24px_rgba(10,102,214,0.4)] tactile-press"
                >
                  <MaterialIcon name="download" className="text-body-md" />
                  <span>{lang === 'vi' ? 'Tải danh bạ (.vcf)' : 'Download vCard (.vcf)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    openPrintableResume(lang);
                    setVcardOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 border border-light-on-primary/15 text-dark-on-surface font-label text-label-sm uppercase tactile-press"
                >
                  <MaterialIcon name="description" className="text-body-md" />
                  <span>CV</span>
                </button>
              </div>
            </div>
          </Modal>
        </main>
      )}
    </GlassShell>
  );
}
