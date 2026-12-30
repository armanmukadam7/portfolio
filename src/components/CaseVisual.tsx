"use client";

import { memo, useId } from "react";
import type { CaseStudy } from "@/data/portfolio";

/**
 * Crisp Apple Keynote architectural SVG art per case study.
 * Zero external image requests — renders instantaneously at Retina DPI.
 */
export const CaseVisual = memo(function CaseVisual({
  item,
}: {
  item: CaseStudy;
}) {
  const [c1, c2, glow] = item.palette;
  const uid = useId().replace(/[^a-z0-9]/gi, "");

  return (
    <svg
      viewBox="0 0 640 380"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${item.title} visual diagram`}
      className="block h-full w-full transition-transform duration-700 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="78%" cy="18%" r="62%">
          <stop offset="0%" stopColor={glow} stopOpacity="0.42" />
          <stop offset="100%" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`scrim-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="52%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <rect width="640" height="380" fill={`url(#bg-${uid})`} />
      <rect width="640" height="380" fill={`url(#glow-${uid})`} />

      {/* Subtle architectural grid */}
      <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
        <line x1="128" y1="0" x2="128" y2="380" />
        <line x1="256" y1="0" x2="256" y2="380" />
        <line x1="384" y1="0" x2="384" y2="380" />
        <line x1="512" y1="0" x2="512" y2="380" />
        <line x1="0" y1="126" x2="640" y2="126" />
        <line x1="0" y1="252" x2="640" y2="252" />
      </g>

      {item.visualTheme === "pipeline" && (
        <g>
          {/* Release Pipeline Nodes */}
          <line x1="115" y1="190" x2="525" y2="190" stroke="rgba(255,255,255,0.34)" strokeWidth="3" strokeDasharray="6 6" />
          {[
            { x: 115, lbl: "DEV" },
            { x: 252, lbl: "STG" },
            { x: 388, lbl: "UAT" },
            { x: 525, lbl: "PROD" },
          ].map((node, i) => (
            <g key={node.lbl}>
              <rect
                x={node.x - 42}
                y="158"
                width="84"
                height="64"
                rx="16"
                fill={i === 3 ? glow : "rgba(255,255,255,0.12)"}
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="1.5"
              />
              <text
                x={node.x}
                y="195"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="14"
                fontWeight="700"
                fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
              >
                {node.lbl}
              </text>
            </g>
          ))}
        </g>
      )}

      {item.visualTheme === "gantt" && (
        <g>
          {/* Apple-clean Gantt Milestone Bars */}
          <rect x="76" y="102" width="190" height="28" rx="14" fill="rgba(255,255,255,0.22)" />
          <rect x="166" y="150" width="230" height="28" rx="14" fill={glow} opacity="0.88" />
          <rect x="274" y="198" width="210" height="28" rx="14" fill="rgba(255,255,255,0.28)" />
          <rect x="380" y="246" width="180" height="28" rx="14" fill="#30d158" opacity="0.9" />
          <line x1="422" y1="84" x2="422" y2="294" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.65" />
        </g>
      )}

      {item.visualTheme === "launch" && (
        <g>
          {/* iOS Device Silhouette + Orbital Rings */}
          <circle cx="320" cy="190" r="118" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
          <circle cx="320" cy="190" r="82" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="1.5" />
          <rect x="266" y="88" width="108" height="204" rx="24" fill="rgba(12,12,16,0.72)" stroke="rgba(255,255,255,0.42)" strokeWidth="2" />
          <rect x="302" y="100" width="36" height="8" rx="4" fill="rgba(255,255,255,0.35)" />
          <rect x="282" y="126" width="76" height="44" rx="10" fill={glow} opacity="0.85" />
          <rect x="282" y="182" width="76" height="14" rx="7" fill="rgba(255,255,255,0.26)" />
          <rect x="282" y="206" width="54" height="14" rx="7" fill="rgba(255,255,255,0.18)" />
          <rect x="282" y="244" width="76" height="26" rx="13" fill="#ffffff" opacity="0.92" />
        </g>
      )}

      {item.visualTheme === "velocity" && (
        <g>
          {/* Sprint Velocity Bars + Trendline */}
          {[
            { x: 110, h: 74 },
            { x: 194, h: 98 },
            { x: 278, h: 120 },
            { x: 362, h: 146 },
            { x: 446, h: 174 },
          ].map((bar, idx) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={284 - bar.h}
              width="52"
              height={bar.h}
              rx="12"
              fill={idx === 4 ? glow : "rgba(255,255,255,0.22)"}
            />
          ))}
          <path
            d="M136 200 L220 176 L304 154 L388 128 L472 100"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="472" cy="100" r="6" fill="#ffffff" />
        </g>
      )}

      <rect width="640" height="380" fill={`url(#scrim-${uid})`} />
    </svg>
  );
});
