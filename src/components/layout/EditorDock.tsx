import { MaterialIcon } from '../ui/MaterialIcon';

export interface DockState {
  largeText: boolean;
  auroraFlow: boolean;
  showGrid: boolean;
  highExposure: boolean;
  monoEditorial: boolean;
  wireframe: boolean;
}

export interface DockActions {
  dockState: DockState;
  toggleLargeText: () => void;
  toggleAuroraFlow: () => void;
  toggleGrid: () => void;
  toggleExposure: () => void;
  toggleMonoEditorial: () => void;
  toggleWireframe: () => void;
  triggerShutter: () => void;
  triggerBiometric: () => void;
  notify: (message: string) => void;
}

interface EditorDockProps extends DockActions {
  compact?: boolean;
}

export function EditorDock({
  dockState,
  toggleLargeText,
  toggleAuroraFlow,
  toggleGrid,
  toggleExposure,
  toggleMonoEditorial,
  toggleWireframe,
  triggerShutter,
  triggerBiometric,
  compact = false,
}: EditorDockProps) {
  const btnSize = compact ? 'w-8 h-8' : 'w-8 h-8 lg:w-10 lg:h-10';
  const iconSize = compact ? 'text-body-md' : 'text-body-md lg:text-title-md';

  const itemClass = (active: boolean) =>
    `${btnSize} rounded-full flex items-center justify-center tactile-press ${
      active
        ? 'bg-ios-blue text-light-on-primary shadow-[0_0_18px_rgba(10,102,214,0.65)]'
        : 'text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-light-on-primary/10'
    }`;

  return (
    <aside
      aria-label="GlassOS Workspace Dock"
      className={
        compact
          ? 'flex flex-col items-center justify-between gap-gutter-xs z-20'
          : 'w-full lg:w-auto flex lg:flex-col items-center justify-between gap-gutter-sm lg:flex-1'
      }
    >
      <div
        className={
          compact
            ? 'w-12 rounded-full bg-obsidian/80 backdrop-blur-xl border border-light-on-primary/15 shadow-2xl py-gutter-sm flex flex-col items-center justify-between gap-gutter-xs flex-1'
            : 'min-w-0 flex-1 lg:w-16 rounded-full bg-obsidian/75 backdrop-blur-xl border border-light-on-primary/15 glass-surface py-gutter-xs lg:py-gutter-md px-gutter-xs lg:px-gutter-sm flex lg:flex-col items-center justify-between gap-gutter-xs lg:gap-gutter-md overflow-x-auto no-scrollbar'
        }
      >
        <button
          type="button"
          aria-label="Typography scale"
          aria-pressed={dockState.largeText}
          title="Cỡ chữ lớn (Large Text)"
          onClick={toggleLargeText}
          className={itemClass(dockState.largeText)}
        >
          <span className="font-title text-title-md">Aa</span>
        </button>

        <button
          type="button"
          aria-label="Aurora ambient flow"
          aria-pressed={dockState.auroraFlow}
          title="Hiệu ứng nền Aurora"
          onClick={toggleAuroraFlow}
          className={itemClass(dockState.auroraFlow)}
        >
          <MaterialIcon name="all_inclusive" className={iconSize} />
        </button>

        <button
          type="button"
          aria-label="Toggle layout grid"
          aria-pressed={dockState.showGrid}
          title="Lưới Blueprint Grid"
          onClick={toggleGrid}
          className={itemClass(dockState.showGrid)}
        >
          <MaterialIcon name="grid_view" className={iconSize} />
        </button>

        <button
          type="button"
          aria-label="Adjust brightness"
          aria-pressed={dockState.highExposure}
          title="Tăng sáng Studio Exposure"
          onClick={toggleExposure}
          className={itemClass(dockState.highExposure)}
        >
          <MaterialIcon name="brightness_6" className={iconSize} />
        </button>

        <button
          type="button"
          aria-label="Monochrome contrast mode"
          aria-pressed={dockState.monoEditorial}
          title="Chế độ Đen Trắng (Monochrome)"
          onClick={toggleMonoEditorial}
          className={itemClass(dockState.monoEditorial)}
        >
          <MaterialIcon name="contrast" className={iconSize} />
        </button>

        <button
          type="button"
          aria-label="Inspect layout layers"
          aria-pressed={dockState.wireframe}
          title="Soi khung Wireframe Layers"
          onClick={toggleWireframe}
          className={itemClass(dockState.wireframe)}
        >
          <MaterialIcon name="layers" className={iconSize} />
        </button>

        <button
          type="button"
          aria-label="Camera shutter flash"
          title="Chụp khung hình (Shutter Flash)"
          onClick={triggerShutter}
          className={itemClass(false)}
        >
          <MaterialIcon name="camera" className={iconSize} />
        </button>
      </div>

      {/* Fingerprint Touch ID Pill */}
      <button
        type="button"
        aria-label="Biometric identity unlock"
        title="Quét sinh trắc học Touch ID"
        onClick={triggerBiometric}
        className={
          compact
            ? 'w-12 h-12 rounded-2xl bg-obsidian/85 backdrop-blur-xl border border-light-on-primary/15 shadow-xl flex items-center justify-center text-dark-on-surface hover:bg-light-on-primary/10 tactile-press'
            : 'w-11 h-11 lg:w-16 lg:h-16 shrink-0 rounded-2xl bg-obsidian/80 backdrop-blur-xl border border-light-on-primary/15 glass-surface flex items-center justify-center text-dark-on-surface hover:border-ios-blue/60 hover:text-ios-blue tactile-press'
        }
      >
        <MaterialIcon name="fingerprint" className={compact ? 'text-title-md' : 'text-headline-sm'} />
      </button>
    </aside>
  );
}
