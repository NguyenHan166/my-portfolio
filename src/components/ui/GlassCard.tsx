import { useRef, type MouseEvent, type ReactNode } from 'react';

type GlassCardVariant = 'obsidian' | 'obsidian-soft' | 'frosted' | 'solid';

interface GlassCardProps {
  children: ReactNode;
  variant?: GlassCardVariant;
  className?: string;
  id?: string;
  as?: 'article' | 'section' | 'div';
  interactive?: boolean;
  spotlight?: boolean;
}

const VARIANT_CLASSES: Record<GlassCardVariant, string> = {
  obsidian: 'bg-obsidian/95 backdrop-blur-xl',
  'obsidian-soft': 'bg-obsidian/90 backdrop-blur-xl',
  frosted: 'bg-light-on-primary/[0.08] backdrop-blur-xl',
  solid: 'bg-obsidian',
};

export function GlassCard({
  children,
  variant = 'obsidian',
  className = '',
  id,
  as: Tag = 'article',
  interactive = false,
  spotlight = true,
}: GlassCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!spotlight || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref as never}
      id={id}
      onMouseMove={spotlight ? handleMouseMove : undefined}
      className={`rounded-3xl border border-light-on-primary/15 glass-surface ${
        spotlight ? 'glass-spotlight' : ''
      } ${
        interactive
          ? 'transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-light-on-primary/30'
          : ''
      } ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}
