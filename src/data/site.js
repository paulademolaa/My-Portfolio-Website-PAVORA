// ---------------------------------------------------------------
// Site-wide info. Edit your links, email and Upwork numbers here.
// ---------------------------------------------------------------

export const site = {
  // The live web address (your domain, pavorastudio.com). Used for Google (sitemap, robots.txt) and link previews.
  // If it ever changes, change it here AND in index.html (the 4 links and the Google info block).
  url: "https://pavorastudio.com",

  name: "Paul Ademola",
  brand: "PAVORA",
  tagline: "Designed with Vision. Built for Impact.",
  location: "Design studio in Nigeria, working worldwide",
  locationShort: "Design studio, working worldwide", // used on very small phones

  // Shown on the Contact page, in the footer and by the chatbot.
  // The contact form opens the visitor's email app addressed to this.
  email: "pavorastudio@gmail.com",
  // How fast you usually reply. Shown on the Contact page and under "Start a project" buttons.
  replyTime: "within a few hours",
  // Your time zone, for the live "local time" clock
  timeZone: "Africa/Lagos",
  city: "Lagos",

  links: {
    upwork: "https://www.upwork.com/freelancers/~01c9c0334f82ec5468",
    linkedin: "https://www.linkedin.com/in/paul-ademola-68697226b",
    instagram: "https://www.instagram.com/pavorastudio",
    // Your X profile link. Leave it empty ("") to hide the X icon.
    x: "",
    // Your Calendly booking page (used by the chatbot's "Book a call" button)
    calendly: "https://calendly.com/pauladebaria/30min",
  },
};

// "Insights from completed jobs" on Upwork — how many clients endorsed each
// quality. Shown on the About page. Update the numbers from your Upwork profile.
export const clientInsights = [
  { label: "Committed to Quality", count: 9 },
  { label: "Clear Communicator", count: 7 },
  { label: "Reliable", count: 7 },
  { label: "Collaborative", count: 4 },
  { label: "Detail Oriented", count: 4 },
  { label: "Accountable for Outcomes", count: 3 },
  { label: "Professional", count: 3 },
  { label: "Solution Oriented", count: 2 },
];

// Upwork numbers shown on the Home, About and Contact pages.
// Keep them in sync with your Upwork profile (last checked 12 Dec 2026).
// "Client endorsements" adds up the clientInsights counts above, so it
// updates by itself when you change those.
export const stats = [
  { value: 4.9, decimals: 1, suffix: "/5", label: "Upwork rating" },
  { value: 20, suffix: "+", label: "Total jobs done" },
  { value: clientInsights.reduce((sum, i) => sum + i.count, 0), label: "Client endorsements" },
  { value: 7, suffix: "+", label: "Years of experience" },
];

// Main navigation (used in the navbar, mobile menu and footer)
export const navLinks = [
  { label: "Work", to: "/work" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

// Links with an empty href are left out automatically.
export const socialLinks = [
  { label: "Upwork", href: site.links.upwork, icon: "upwork" },
  { label: "LinkedIn", href: site.links.linkedin, icon: "linkedin" },
  { label: "Instagram", href: site.links.instagram, icon: "instagram" },
  { label: "X", href: site.links.x, icon: "x" },
].filter((link) => link.href);
