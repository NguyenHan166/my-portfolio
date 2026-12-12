interface SelectionBoxProps {
  label: string;
  size?: 'md' | 'sm';
  className?: string;
}

export function SelectionBox({ label, size = 'md', className = '' }: SelectionBoxProps) {
  const isSm = size === 'sm';

  return (
    <div
      className={`relative inline-flex items-center justify-center bg-ios-blue/90 border border-dark-primary/80 shadow-[0_8px_28px_rgba(10,102,214,0.45)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.02] hover:shadow-[0_12px_34px_rgba(10,102,214,0.6)] ${
        isSm ? 'rounded-xl px-gutter-md py-gutter-sm' : 'rounded-sm px-gutter-lg py-gutter-xs'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute flex flex-col items-center ${
          isSm ? '-top-2 -left-1' : '-top-2.5 -left-1.5'
        }`}
      >
        <span
          className={`${
            isSm ? 'w-2.5 h-2.5' : 'w-3 h-3'
          } rounded-full bg-ios-blue border-2 border-light-on-primary shadow`}
        />
        <span className={`w-0.5 ${isSm ? 'h-4' : 'h-6'} bg-ios-blue`} />
      </span>

      <span
        className={
          isSm
            ? 'font-mono text-mono-xs text-light-on-primary uppercase'
            : 'font-label text-label-lg text-light-on-primary uppercase tracking-widest'
        }
      >
        {label}
      </span>

      <span
        aria-hidden="true"
        className={`absolute flex flex-col items-center ${
          isSm ? '-bottom-2 -right-1' : '-bottom-2.5 -right-1.5'
        }`}
      >
        <span className={`w-0.5 ${isSm ? 'h-4' : 'h-6'} bg-ios-blue`} />
        <span
          className={`${
            isSm ? 'w-2.5 h-2.5' : 'w-3 h-3'
          } rounded-full bg-ios-blue border-2 border-light-on-primary shadow`}
        />
      </span>
    </div>
  );
}
