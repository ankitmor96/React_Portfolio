import React from 'react';

export const GitHubBrandIcon = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export const LinkedInBrandIcon = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const JsBadgeIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="6" fill="#F7DF1E" />
    <path
      d="M21.4 33.8c0 2.7-1.6 4-3.9 4-1.6 0-2.7-.8-3.3-1.9l1.8-1.1c.3.6.7 1.1 1.4 1.1.8 0 1.3-.3 1.3-1.6V23h2.7v10.8zm9.7 4c-2.6 0-4.3-1.2-5.1-2.9l1.8-1.1c.6 1 1.4 1.7 2.8 1.7 1.2 0 2-.6 2-1.4 0-1-.8-1.3-2.1-1.9l-.7-.3c-2.1-.9-3.5-2-3.5-4.4 0-2.2 1.7-3.8 4.3-3.8 1.9 0 3.2.6 4.2 2.3l-1.8 1.1c-.5-.8-1-1.1-1.8-1.1-.8 0-1.4.5-1.4 1.1 0 .8.5 1.1 1.8 1.7l.7.3c2.5 1.1 3.9 2.2 3.9 4.6 0 2.6-2 4.1-4.8 4.1z"
      fill="#111827"
    />
  </svg>
);

export const ReactBrandIcon = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="3.6" fill="#61DAFB" />
    <ellipse cx="24" cy="24" rx="18" ry="7" stroke="#61DAFB" strokeWidth="2.4" />
    <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" stroke="#61DAFB" strokeWidth="2.4" />
    <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" stroke="#61DAFB" strokeWidth="2.4" />
  </svg>
);

export const NodeBrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path
      d="M24 4L41.3 14v20L24 44 6.7 34V14L24 4z"
      stroke="#4ADE80"
      strokeWidth="3"
      fill="rgba(34, 197, 94, 0.12)"
    />
    <text x="24" y="29" textAnchor="middle" fill="#4ADE80" fontSize="14" fontWeight="800" fontFamily="monospace">
      JS
    </text>
  </svg>
);

export const MongoBrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path
      d="M24 5c0 0-10 10.5-10 21.5C14 34 19 39.5 24 42c5-2.5 10-8 10-15.5C34 15.5 24 5 24 5z"
      fill="#22C55E"
      fillOpacity="0.2"
      stroke="#22C55E"
      strokeWidth="2.6"
    />
    <path d="M24 12v31" stroke="#4ADE80" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const ExpressBrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <rect x="4" y="8" width="40" height="32" rx="8" fill="rgba(148,163,184,0.12)" stroke="#94A3B8" strokeWidth="2.4" />
    <text x="24" y="29" textAnchor="middle" fill="#E2E8F0" fontSize="15" fontWeight="700" fontFamily="monospace">
      ex
    </text>
  </svg>
);

export const TypeScriptBrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="6" fill="#3178C6" />
    <text x="27" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" fontFamily="sans-serif">
      TS
    </text>
  </svg>
);

export const Html5BrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <path d="M8 6h32l-3 32-13 4-13-4L8 6z" fill="#E34F26" />
    <path d="M24 9v30l10.5-3 2.5-27H24z" fill="#EF652A" />
    <path d="M16 15h16l-.5 4.5H20.5l.4 4.5h10.2l-.9 9.5-6.2 1.8-6.2-1.8-.4-4.5h4.2l.2 2 2.2.6 2.2-.6.3-3.5H16.8L16 15z" fill="#FFF" />
  </svg>
);

export const Css3BrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <path d="M8 6h32l-3 32-13 4-13-4L8 6z" fill="#1572B6" />
    <path d="M24 9v30l10.5-3 2.5-27H24z" fill="#33A9DC" />
    <path d="M16 15h16l-.6 4.5H21.2l.4 4h9.4l-.8 9.8-6.2 1.7-6.2-1.7-.4-4.3h4.2l.2 1.8 2.2.6 2.2-.6.4-3.8H16.8L16 15z" fill="#FFF" />
  </svg>
);

export const BootstrapBrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <rect x="4" y="6" width="40" height="36" rx="10" fill="#7952B3" />
    <text x="24" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800" fontFamily="sans-serif">
      B
    </text>
  </svg>
);

export const DockerBrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <rect x="13" y="16" width="6" height="5" rx="1" fill="#38BDF8" />
    <rect x="20" y="16" width="6" height="5" rx="1" fill="#38BDF8" />
    <rect x="27" y="16" width="6" height="5" rx="1" fill="#38BDF8" />
    <rect x="20" y="10" width="6" height="5" rx="1" fill="#0EA5E9" />
    <path
      d="M7 24h29c2.5 0 4.5-1.5 5.5-3.5 1.5 1 2 3 1 5-1.5 7-8 12.5-18.5 12.5C13.5 38 7 32 7 24z"
      fill="#0284C7"
      fillOpacity="0.3"
      stroke="#38BDF8"
      strokeWidth="2.4"
    />
  </svg>
);

export const AwsBrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <text x="24" y="25" textAnchor="middle" fill="#FBBF24" fontSize="15" fontWeight="800" fontFamily="sans-serif">
      AWS
    </text>
    <path d="M11 31c7 5 19 5 26 0" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M33 29l4 1-1.5 4" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MysqlBrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <ellipse cx="24" cy="14" rx="14" ry="5" stroke="#38BDF8" strokeWidth="2.4" fill="rgba(56,189,248,0.12)" />
    <path d="M10 14v10c0 2.8 6.3 5 14 5s14-2.2 14-5V14" stroke="#38BDF8" strokeWidth="2.4" />
    <path d="M10 24v10c0 2.8 6.3 5 14 5s14-2.2 14-5V24" stroke="#F59E0B" strokeWidth="2.4" />
  </svg>
);

export const PostgresBrandIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path
      d="M14 18c0-6.5 4.5-11 10-11s10 4.5 10 11c0 5.5-2.8 11-5 14.5-.9 1.4-1.8 4.5-2.5 6.5-.4 1.2-2.2 1.2-2.5 0-.7-2-1.6-5.1-2.5-6.5-2.2-3.5-5-9-5-14.5z"
      fill="rgba(59, 130, 246, 0.16)"
      stroke="#60A5FA"
      strokeWidth="2.4"
    />
    <circle cx="20.5" cy="17.5" r="1.6" fill="#93C5FD" />
    <circle cx="27.5" cy="17.5" r="1.6" fill="#93C5FD" />
    <path d="M24 21v12" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);
