import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { MaterialIcon } from './MaterialIcon';

/**
 * Personality Architecture Diagram ("Kiến trúc Tính cách"):
 * Energy In (Cà phê + Ý tưởng) -> Core Hub (Bản tính Hân)
 * -> 3 Parallel Personality Lanes with live SVG signal pulses + Pause/Live toggle.
 */
export function SystemFlowDiagram() {
  const { lang } = useLanguage();
  const [paused, setPaused] = useState(false);

  const isVi = lang === 'vi';

  return (
    <div className="w-full flex flex-col gap-gutter-sm">
      <div className="flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-xs">
          <span
            className={`w-2 h-2 rounded-full ${paused ? 'bg-dark-outline' : 'bg-ios-green'}`}
            aria-hidden="true"
          />
          <span className="font-mono text-mono-xs text-dark-primary uppercase">
            {isVi ? 'KIẾN TRÚC TÍNH CÁCH // HÂN OS' : 'PERSONALITY ARCH // HAN OS'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume pulse' : 'Pause pulse'}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-obsidian/70 border border-light-on-primary/15 font-mono text-mono-xs text-dark-on-surface-variant hover:text-dark-on-surface tactile-press"
        >
          <MaterialIcon name={paused ? 'play_arrow' : 'pause'} className="text-body-sm" />
          <span>{paused ? 'PLAY' : 'LIVE'}</span>
        </button>
      </div>

      {/* Orthogonal Personality Hub-and-Lanes SVG Diagram */}
      <div className="w-full rounded-2xl bg-obsidian/75 border border-light-on-primary/10 px-gutter-sm py-gutter-sm overflow-hidden">
        <svg
          viewBox="0 0 460 112"
          className="w-full h-auto block"
          role="img"
          aria-label="Personality architecture diagram of Nguyen Han"
        >
          {/* Base static connector rails */}
          <g stroke="rgba(186,198,236,0.22)" strokeWidth="1.5" fill="none">
            <path d="M104 56 H156" />
            <path d="M276 56 H300 V22 H324" />
            <path d="M276 56 H324" />
            <path d="M276 56 H300 V90 H324" />
          </g>

          {/* Animated signal pulses */}
          <g fill="none" strokeLinecap="round">
            <path
              d="M104 56 H156"
              stroke="#0A66D6"
              strokeWidth="2"
              className={paused ? '' : 'animate-flow-pulse'}
            />
            <path
              d="M276 56 H300 V22 H324"
              stroke="#699BF7"
              strokeWidth="2"
              className={paused ? '' : 'animate-flow-pulse'}
            />
            <path
              d="M276 56 H324"
              stroke="#34C759"
              strokeWidth="2"
              className={paused ? '' : 'animate-flow-pulse-slow'}
            />
            <path
              d="M276 56 H300 V90 H324"
              stroke="#F59E0B"
              strokeWidth="2"
              className={paused ? '' : 'animate-flow-pulse'}
            />
          </g>

          {/* Left Input Node: Coffee + Ideas */}
          <g transform="translate(6, 35)">
            <rect
              width="98"
              height="42"
              rx="10"
              fill="#151D1F"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1"
            />
            <text
              x="49"
              y="18"
              textAnchor="middle"
              fill="#F4F6F8"
              fontSize="8.5"
              fontFamily="Be Vietnam Pro, sans-serif"
              fontWeight="700"
            >
              {isVi ? 'Ý TƯỞNG MỚI' : 'NEW IDEAS'}
            </text>
            <text
              x="49"
              y="31"
              textAnchor="middle"
              fill="#8F9098"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {isVi ? '+ CÀ PHÊ' : '+ COFFEE'}
            </text>
          </g>

          {/* Center Core Hub */}
          <g transform="translate(156, 29)">
            <rect
              width="120"
              height="54"
              rx="12"
              fill="#0E1A38"
              stroke="#0A66D6"
              strokeWidth="1.4"
            />
            <text
              x="60"
              y="23"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9.5"
              fontFamily="Be Vietnam Pro, sans-serif"
              fontWeight="700"
            >
              {isVi ? 'CHẤT RIÊNG' : 'CORE VIBE'}
            </text>
            <text
              x="60"
              y="38"
              textAnchor="middle"
              fill="#BAC6EC"
              fontSize="7.8"
              fontFamily="JetBrains Mono, monospace"
            >
              {isVi ? 'TÒ MÒ · THỰC TẾ' : 'CURIOUS · REAL'}
            </text>
          </g>

          {/* Right Lane 1: Builder */}
          <g transform="translate(324, 8)">
            <rect
              width="130"
              height="28"
              rx="8"
              fill="#151D1F"
              stroke="rgba(105,155,247,0.45)"
              strokeWidth="1"
            />
            <circle cx="13" cy="14" r="3" fill="#699BF7" />
            <text
              x="22"
              y="17"
              fill="#F4F6F8"
              fontSize="8.2"
              fontFamily="Be Vietnam Pro, sans-serif"
              fontWeight="600"
            >
              {isVi ? 'Thích làm đồ thật' : 'Loves Building'}
            </text>
          </g>

          {/* Right Lane 2: Warm & Fun */}
          <g transform="translate(324, 42)">
            <rect
              width="130"
              height="28"
              rx="8"
              fill="#151D1F"
              stroke="rgba(52,199,89,0.45)"
              strokeWidth="1"
            />
            <circle cx="13" cy="14" r="3" fill="#34C759" />
            <text
              x="22"
              y="17"
              fill="#F4F6F8"
              fontSize="8.2"
              fontFamily="Be Vietnam Pro, sans-serif"
              fontWeight="600"
            >
              {isVi ? 'Hài hước, dễ gần' : 'Fun & Approachable'}
            </text>
          </g>

          {/* Right Lane 3: Always Learning */}
          <g transform="translate(324, 76)">
            <rect
              width="130"
              height="28"
              rx="8"
              fill="#151D1F"
              stroke="rgba(245,158,11,0.45)"
              strokeWidth="1"
            />
            <circle cx="13" cy="14" r="3" fill="#F59E0B" />
            <text
              x="22"
              y="17"
              fill="#F4F6F8"
              fontSize="8.2"
              fontFamily="Be Vietnam Pro, sans-serif"
              fontWeight="600"
            >
              {isVi ? 'Mê công nghệ & AI' : 'Tech & AI Explorer'}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
