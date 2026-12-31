// Line icons for the services (24 x 24, drawn to match the site's thin UI icons)
const paths = {
  // Pen tool: logo and identity
  identity: (
    <>
      <path d="M12 2.75 18.25 10 12 21.25 5.75 10Z" />
      <path d="M12 2.75v6.6" />
      <circle cx="12" cy="11.1" r="1.75" />
    </>
  ),
  // Figma logo: UI/UX design
  interface: (
    <>
      <path d="M5.5 5.5A3.5 3.5 0 0 1 9 2h3v7H9a3.5 3.5 0 0 1-3.5-3.5Z" />
      <path d="M12 2h3a3.5 3.5 0 1 1 0 7h-3Z" />
      <path d="M5.5 12.5A3.5 3.5 0 0 1 9 9h3v7H9a3.5 3.5 0 0 1-3.5-3.5Z" />
      <circle cx="15" cy="12.5" r="3.5" />
      <path d="M5.5 19.5A3.5 3.5 0 0 1 9 16h3v3.5a3.5 3.5 0 1 1-6.5 0Z" />
    </>
  ),
  // Slide on a stand: presentations
  deck: (
    <>
      <rect x="3" y="3.75" width="18" height="12.5" rx="2.25" />
      <path d="M12 16.25V20M8.5 20.25h7" />
      <path d="M8 12.75v-2M11.5 12.75V8.5M15 12.75v-3.25" />
    </>
  ),
  // Browser with code: websites
  website: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.75" />
      <path d="M3 9h18" />
      <path d="M10 12.25 7.75 14.5 10 16.75M14 12.25l2.25 2.25L14 16.75" />
    </>
  ),
  // Dashboard: web apps and dashboards
  webapp: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.75" />
      <path d="M8.5 4v16" />
      <path d="M12 15.5v-3M15 15.5v-6M18 15.5v-4" />
    </>
  ),
  // Shield with a tick: care and security
  security: (
    <>
      <path d="M12 2.75 19.25 5.5v5.75c0 4.6-3.05 8.35-7.25 10-4.2-1.65-7.25-5.4-7.25-10V5.5Z" />
      <path d="m8.75 12 2.25 2.25 4.25-4.5" />
    </>
  ),
  // Compass: strategy
  strategy: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1Z" />
    </>
  ),
  // Megaphone: flyers and ads
  ads: (
    <>
      <path d="M4 10.25v3.5c0 .6.45 1 1 1h2l6 4.25V5L7 9.25H5c-.55 0-1 .45-1 1Z" />
      <path d="M16.75 9.25a3.9 3.9 0 0 1 0 5.5M19.25 6.75a7.4 7.4 0 0 1 0 10.5" />
    </>
  ),
};

export default function ServiceIcon({ name, className = "size-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
