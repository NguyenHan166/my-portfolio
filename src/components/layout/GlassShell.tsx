import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AVATAR_IMAGE, PROFILE } from '../../data/profile';
import { EASE_OUT, SPRING_SURFACE } from '../../utils/motion';
import { MaterialIcon } from '../ui/MaterialIcon';
import { FooterPill } from './FooterPill';
import { TopNavbar } from './TopNavbar';
import type { DockActions, DockState } from './EditorDock';

interface GlassShellProps {
  footerText: string;
  children: (actions: DockActions) => ReactNode;
}

export function GlassShell({ footerText, children }: GlassShellProps) {
  const [dockState, setDockState] = useState<DockState>({
    largeText: false,
    auroraFlow: true,
    showGrid: false,
    highExposure: false,
    monoEditorial: false,
    wireframe: false,
  });
  const [shutterKey, setShutterKey] = useState<number | null>(null);
  const [biometricPhase, setBiometricPhase] = useState<'idle' | 'scanning' | 'verified'>('idle');
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);

  const notify = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Apply real root font-size scaling when Aa (Large Text) is toggled
  useEffect(() => {
    document.documentElement.style.fontSize = dockState.largeText ? '18px' : '16px';
    return () => {
      document.documentElement.style.fontSize = '16px';
    };
  }, [dockState.largeText]);

  const toggleLargeText = useCallback(() => {
    setDockState((prev) => {
      const next = !prev.largeText;
      setToast({ id: Date.now(), text: next ? 'Cỡ chữ: LỚN (112%)' : 'Cỡ chữ: TIÊU CHUẨN' });
      return { ...prev, largeText: next };
    });
  }, []);

  const toggleAuroraFlow = useCallback(() => {
    setDockState((prev) => {
      const next = !prev.auroraFlow;
      setToast({ id: Date.now(), text: next ? 'Aurora Glow: BẬT' : 'Aurora Glow: TẮT' });
      return { ...prev, auroraFlow: next };
    });
  }, []);

  const toggleGrid = useCallback(() => {
    setDockState((prev) => {
      const next = !prev.showGrid;
      setToast({ id: Date.now(), text: next ? 'Blueprint Grid: BẬT' : 'Blueprint Grid: TẮT' });
      return { ...prev, showGrid: next };
    });
  }, []);

  const toggleExposure = useCallback(() => {
    setDockState((prev) => {
      const next = !prev.highExposure;
      setToast({ id: Date.now(), text: next ? 'Studio Exposure: SÁNG' : 'Studio Exposure: CHUẨN' });
      return { ...prev, highExposure: next };
    });
  }, []);

  const toggleMonoEditorial = useCallback(() => {
    setDockState((prev) => {
      const next = !prev.monoEditorial;
      setToast({ id: Date.now(), text: next ? 'Chế độ Đen Trắng: BẬT' : 'Chế độ Màu: CHUẨN' });
      return { ...prev, monoEditorial: next };
    });
  }, []);

  const toggleWireframe = useCallback(() => {
    setDockState((prev) => {
      const next = !prev.wireframe;
      setToast({ id: Date.now(), text: next ? 'Wireframe Layers: BẬT' : 'Wireframe Layers: TẮT' });
      return { ...prev, wireframe: next };
    });
  }, []);

  const triggerShutter = useCallback(() => {
    setShutterKey(Date.now());
    setToast({ id: Date.now(), text: 'SHOT CAPTURED // GLASSOS STUDIO' });
    window.setTimeout(() => setShutterKey(null), 300);
  }, []);

  const triggerBiometric = useCallback(() => {
    setBiometricPhase('scanning');
  }, []);

  useEffect(() => {
    if (biometricPhase !== 'scanning') return;
    const t = window.setTimeout(() => setBiometricPhase('verified'), 850);
    return () => window.clearTimeout(t);
  }, [biometricPhase]);

  useEffect(() => {
    if (biometricPhase === 'idle') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBiometricPhase('idle');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [biometricPhase]);

  const filterClasses = [
    dockState.highExposure ? 'brightness-125 saturate-110' : '',
    dockState.monoEditorial ? 'grayscale contrast-125' : '',
    dockState.wireframe ? 'glassos-wireframe' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-clip bg-gradient-to-br from-slate-backdrop via-dark-surface-container-low to-obsidian flex flex-col items-center justify-center p-gutter-sm sm:p-gutter-md lg:px-page-margin lg:py-5 transition-[filter] duration-surface-enter ${filterClasses}`}
    >
      {/* Subtle Ambient Glass Reflections */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={`absolute -top-32 -left-24 w-96 h-96 rounded-full blur-3xl transition-[background-color,opacity] duration-500 ${
            dockState.auroraFlow
              ? 'bg-ios-blue/45 opacity-100 animate-aurora'
              : 'bg-slate-glow/50 opacity-85'
          }`}
        />
        <div
          className={`absolute top-1/3 right-0 w-96 h-96 rounded-full blur-3xl transition-[background-color,opacity] duration-500 ${
            dockState.auroraFlow
              ? 'bg-cyan-500/35 opacity-100 animate-aurora'
              : 'bg-dark-secondary-container/40 opacity-85'
          }`}
        />
        <div
          className={`absolute -bottom-24 left-1/3 w-96 h-96 rounded-full blur-3xl transition-[background-color,opacity] duration-500 ${
            dockState.auroraFlow
              ? 'bg-emerald-500/25 opacity-100 animate-aurora'
              : 'bg-dark-primary-container/60 opacity-85'
          }`}
        />
        {dockState.showGrid && <div className="absolute inset-0 glassos-grid-overlay" />}
      </div>

      {/* Camera Shutter Flash Overlay */}
      {shutterKey && (
        <div
          key={shutterKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 bg-white animate-shutter-flash"
        />
      )}

      {/* Main 1440px Artboard Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-gutter-sm md:gap-gutter-md">
        <TopNavbar />

        {children({
          dockState,
          toggleLargeText,
          toggleAuroraFlow,
          toggleGrid,
          toggleExposure,
          toggleMonoEditorial,
          toggleWireframe,
          triggerShutter,
          triggerBiometric,
          notify,
        })}

        <FooterPill text={footerText} />
      </div>

      {/* Holographic Touch ID Biometric Identity Pass Overlay */}
      <AnimatePresence>
        {biometricPhase !== 'idle' && (
          <motion.div
            key="biometric-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Touch ID Biometric Pass"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onClick={() => setBiometricPhase('idle')}
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-obsidian/80 backdrop-blur-lg"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              transition={SPRING_SURFACE}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-3xl bg-obsidian/95 border border-ios-blue/40 glass-surface p-gutter-lg overflow-hidden flex flex-col items-center text-center gap-gutter-md shadow-[0_24px_80px_rgba(10,102,214,0.35)]"
            >
              {/* Top subtle glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-40 rounded-full bg-ios-blue/30 blur-3xl"
              />

              {/* Biometric Scanner Ring / Verified Avatar */}
              <div className="relative w-24 h-24 flex items-center justify-center">
                {biometricPhase === 'scanning' ? (
                  <>
                    <motion.span
                      animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full border-2 border-ios-blue"
                    />
                    <div className="relative w-20 h-20 rounded-full bg-ios-blue/15 border border-ios-blue/60 flex items-center justify-center overflow-hidden">
                      <MaterialIcon name="fingerprint" className="text-[44px] text-ios-blue" />
                      <motion.span
                        initial={{ y: -36 }}
                        animate={{ y: 36 }}
                        transition={{ duration: 0.75, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                        className="absolute inset-x-0 h-0.5 bg-cyan-300 shadow-[0_0_12px_#67E8F9]"
                      />
                    </div>
                  </>
                ) : (
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={SPRING_SURFACE}
                    className="relative w-24 h-24 rounded-full p-0.5 bg-gradient-to-tr from-ios-blue via-cyan-400 to-ios-green shadow-[0_0_32px_rgba(52,199,89,0.4)]"
                  >
                    <img
                      src={AVATAR_IMAGE}
                      alt={PROFILE.fullName}
                      className="w-full h-full rounded-full object-cover object-top"
                    />
                    <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-ios-green text-obsidian flex items-center justify-center border-2 border-obsidian shadow-lg">
                      <MaterialIcon name="check" className="text-body-md font-bold" />
                    </span>
                  </motion.div>
                )}
              </div>

              <div className="relative z-10 flex flex-col gap-1">
                <span
                  className={`font-mono text-mono-xs uppercase ${
                    biometricPhase === 'verified' ? 'text-ios-green' : 'text-cyan-300'
                  }`}
                >
                  {biometricPhase === 'scanning'
                    ? 'ĐANG QUÉT SINH TRẮC HỌC...'
                    : 'ĐÃ XÁC THỰC // GLASSOS PASS'}
                </span>
                <h2 className="font-display text-headline-lg-mobile text-dark-on-surface uppercase">
                  {PROFILE.fullName}
                </h2>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  Hải Anh, Việt Nam • Phần mềm · AI · Nội dung số
                </p>
              </div>

              {biometricPhase === 'verified' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="w-full flex flex-col gap-gutter-sm pt-gutter-xs"
                >
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-light-on-primary/5 border border-light-on-primary/10 py-2 px-1">
                      <span className="block font-mono text-mono-xs text-dark-primary">ROLE</span>
                      <span className="font-title text-body-sm text-dark-on-surface">Builder</span>
                    </div>
                    <div className="rounded-xl bg-light-on-primary/5 border border-light-on-primary/10 py-2 px-1">
                      <span className="block font-mono text-mono-xs text-dark-primary">BASE</span>
                      <span className="font-title text-body-sm text-dark-on-surface">Hải Anh</span>
                    </div>
                    <div className="rounded-xl bg-light-on-primary/5 border border-light-on-primary/10 py-2 px-1">
                      <span className="block font-mono text-mono-xs text-dark-primary">STATUS</span>
                      <span className="font-title text-body-sm text-ios-green">Active</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBiometricPhase('idle')}
                    className="w-full py-2.5 rounded-full bg-ios-blue hover:brightness-110 text-light-on-primary font-label text-label-sm uppercase shadow-lg tactile-press"
                  >
                    ĐÓNG THẺ XÁC THỰC
                  </button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Apple Dynamic Island-style Floating GlassOS HUD Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={SPRING_SURFACE}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-gutter-lg py-gutter-sm rounded-full bg-obsidian/95 backdrop-blur-2xl border border-ios-blue/50 shadow-[0_14px_36px_rgba(0,0,0,0.65)] flex items-center gap-gutter-sm"
          >
            <span
              className="w-2 h-2 rounded-full bg-ios-blue shadow-[0_0_8px_#0A66D6]"
              aria-hidden="true"
            />
            <span className="font-mono text-mono-xs text-dark-on-surface uppercase whitespace-nowrap">
              {toast.text}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
