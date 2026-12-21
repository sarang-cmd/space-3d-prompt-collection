// Small stroke icons drawn for this site. One consistent 1.5px line weight.

const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
};

export const IconSearch = (p) => (
  <svg {...base} {...p}>
    <circle cx="7" cy="7" r="4.4" />
    <path d="M10.4 10.4 14 14" />
  </svg>
);

export const IconClose = (p) => (
  <svg {...base} {...p}>
    <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
  </svg>
);

export const IconCopy = (p) => (
  <svg {...base} {...p}>
    <rect x="5.5" y="5.5" width="8" height="8" rx="1.6" />
    <path d="M10.5 5.5V4A1.5 1.5 0 0 0 9 2.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5" />
  </svg>
);

export const IconCheck = (p) => (
  <svg {...base} {...p}>
    <path d="m3 8.4 3.2 3.1L13 4.6" />
  </svg>
);

export const IconChevron = (p) => (
  <svg {...base} {...p}>
    <path d="m4 6 4 4 4-4" />
  </svg>
);

export const IconArrow = (p) => (
  <svg {...base} {...p}>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export const IconPlay = (p) => (
  <svg {...base} {...p}>
    <path d="M5.2 3.4v9.2L12.6 8 5.2 3.4Z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconStop = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="8" height="8" rx="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const IconKey = (p) => (
  <svg {...base} {...p}>
    <circle cx="5.4" cy="10.6" r="2.9" />
    <path d="m7.6 8.4 5.4-5.4M10.4 5.6l1.9 1.9M12.2 3.8l1.9 1.9" />
  </svg>
);

export const IconSpark = (p) => (
  <svg {...base} {...p}>
    <path d="M8 1.8c.5 3.3 2.4 5.4 6.2 6.2-3.8.8-5.7 2.9-6.2 6.2-.5-3.3-2.4-5.4-6.2-6.2C5.6 7.2 7.5 5.1 8 1.8Z" />
  </svg>
);

export const IconTrash = (p) => (
  <svg {...base} {...p}>
    <path d="M2.8 4.4h10.4M6.2 4.4V3.1c0-.4.3-.7.7-.7h2.2c.4 0 .7.3.7.7v1.3M4.2 4.4l.6 8.1c0 .5.5.9 1 .9h4.4c.5 0 1-.4 1.1-.9l.6-8.1" />
  </svg>
);

export const IconSort = (p) => (
  <svg {...base} {...p}>
    <path d="M4.5 3v10M2 5.5 4.5 3 7 5.5M11.5 13V3M9 10.5l2.5 2.5 2.5-2.5" />
  </svg>
);

export const IconOrbit = ({ size = 22, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
    <circle cx="12" cy="12" r="3.2" fill="currentColor" />
    <ellipse cx="12" cy="12" rx="10" ry="4.4" stroke="currentColor" strokeWidth="1.2" transform="rotate(-28 12 12)" opacity="0.75" />
    <circle cx="20.2" cy="7.4" r="1.5" fill="currentColor" />
  </svg>
);
