export type TechIconId =
  | 'chatgpt'
  | 'antigravity'
  | 'cloudflare'
  | 'capcut'
  | 'redis'
  | 'nodejs'
  | 'react'
  | 'postgresql';

interface TechBrandIconProps {
  id: TechIconId;
  className?: string;
}

/**
 * Full-color brand marks for Nguyễn Hân's daily tools (AI, Cloud, Content & Engineering).
 */
export function TechBrandIcon({ id, className = 'w-5 h-5' }: TechBrandIconProps) {
  switch (id) {
    case 'chatgpt':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#10A37F" fillOpacity="0.18" stroke="#10A37F" strokeWidth="1.5" />
          <path
            d="M12 6.5L15.8 8.7V13.1L12 15.3L8.2 13.1V8.7L12 6.5Z"
            stroke="#34D399"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11" r="1.6" fill="#34D399" />
        </svg>
      );
    case 'antigravity':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3.5L19 19H15.4L13.9 15.4H10.1L8.6 19H5L12 3.5Z"
            fill="#0A66D6"
            fillOpacity="0.22"
            stroke="#5BA4FF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 8.2L13.4 12.2H10.6L12 8.2Z" fill="#5BA4FF" />
        </svg>
      );
    case 'cloudflare':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7.5 16.5H17.5C19.2 16.5 20.5 15.2 20.5 13.6C20.5 12.1 19.4 10.9 17.9 10.7C17.4 8.3 15.2 6.5 12.6 6.5C10.2 6.5 8.2 8.1 7.5 10.3C5.5 10.5 4 12.1 4 14.1C4 15.5 5.1 16.5 7.5 16.5Z"
            fill="#F38020"
            fillOpacity="0.25"
            stroke="#F38020"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M14.5 13.5H18.5" stroke="#FBAE40" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'capcut':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 7.5L19 16.5M5 16.5L19 7.5"
            stroke="#F4F6F8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect
            x="4.5"
            y="6"
            width="10.5"
            height="12"
            rx="2.5"
            stroke="#BAC6EC"
            strokeWidth="1.4"
            strokeOpacity="0.8"
          />
        </svg>
      );
    case 'redis':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 4L20 8L12 12L4 8L12 4Z"
            fill="#DC382D"
            fillOpacity="0.28"
            stroke="#FF574A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M4 12L12 16L20 12"
            stroke="#DC382D"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 16L12 20L20 16"
            stroke="#DC382D"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2L3.5 6.9V16.7L12 21.6L20.5 16.7V6.9L12 2Z"
            fill="#5FA04E"
            fillOpacity="0.18"
            stroke="#5FA04E"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.5V9.5L14.5 14.5V9.5"
            stroke="#83CD29"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'postgresql':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse
            cx="12"
            cy="6.5"
            rx="7"
            ry="3"
            fill="#4169E1"
            fillOpacity="0.25"
            stroke="#699BF7"
            strokeWidth="1.6"
          />
          <path
            d="M5 6.5V12C5 13.7 8.1 15 12 15C15.9 15 19 13.7 19 12V6.5"
            stroke="#699BF7"
            strokeWidth="1.6"
          />
          <path
            d="M5 12V17.5C5 19.2 8.1 20.5 12 20.5C15.9 20.5 19 19.2 19 17.5V12"
            stroke="#4169E1"
            strokeWidth="1.6"
          />
        </svg>
      );
  }
}
