interface MaterialIconProps {
  name: string;
  className?: string;
  ariaLabel?: string;
}

export function MaterialIcon({ name, className = '', ariaLabel }: MaterialIconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      {name}
    </span>
  );
}
