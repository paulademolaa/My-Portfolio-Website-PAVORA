// ---------------------------------------------------------------
// Services, testimonials and About-page lists. Edit the text freely.
// ---------------------------------------------------------------

// "art" picks which illustration shows next to the service:
// "web", "brand", "mobile" or "deck" (see src/components/Mockups.jsx)
// Services, grouped the way most projects run: Design, then Build, then Visibility.
// Shown on the Home page (short) and the Services page (with "includes").
// icon: one of the names in src/components/ServiceIcon.jsx
export const serviceGroups = [
  {
    number: "01",
    title: "Design",
    line: "How people see and use your brand.",
    services: [
      {
        icon: "identity",
        title: "Logo & Brand Identity",
        summary: "A logo, colours and fonts that make your brand easy to recognise, with simple guidelines to keep it consistent everywhere.",
        includes: ["Logo and its variations", "Colours and typography", "Brand guidelines"],
      },
      {
        icon: "interface",
        title: "UI/UX Design",
        summary: "Websites and apps designed screen by screen, with a clickable prototype you can try before anything is built.",
        includes: ["Website and app screens", "Clickable prototype", "Phone and desktop layouts"],
      },
      {
        icon: "deck",
        title: "Presentation Design",
        summary: "Pitch decks that tell your story clearly and look like your brand, ready for investors, partners and customers.",
        includes: ["Pitch decks for investors", "Business presentations", "Slides in your brand style"],
      },
    ],
  },
  {
    number: "02",
    title: "Build",
    line: "Where your design becomes real.",
    services: [
      {
        icon: "website",
        title: "Website Development",
        summary: "Your design turned into a fast, secure website that works on every phone, tablet and computer, tested and launched for you.",
        includes: ["Works on every screen", "Fast and secure", "Tested and launched"],
      },
    ],
  },
  {
    number: "03",
    title: "Visibility",
    line: "How the right people find and remember you.",
    services: [
      {
        icon: "strategy",
        title: "Brand Strategy",
        summary: "We get clear on your audience, your goals and what makes you different, so every design speaks to the right people.",
        includes: ["Audience and goals", "Brand message", "Direction for every design"],
      },
      {
        icon: "ads",
        title: "Flyers & Ads",
        summary: "Flyers, social media ads and campaign visuals that get your brand seen, even before you have a website.",
        includes: ["Flyers and posters", "Social media ads", "Campaign visuals"],
      },
    ],
  },
];

// Flat list (used by the chat assistant)
export const services = serviceGroups.flatMap((group) =>
  group.services.map((service) => ({ title: service.title, description: service.summary })),
);

// The PAVORA process, shown on the Services page
export const phases = [
  { title: "Logo & branding", text: "Logo, colours, fonts and guidelines. Always first, and flyers or ads can follow right away.", tag: "Phase 1" },
  { title: "Website & app design", text: "Your website or app designed and clickable, so you see it before it's built.", tag: "Phase 2" },
  { title: "Development", text: "Your design built, tested and launched as a fast website on every screen.", tag: "Phase 3" },
  { title: "Presentation", text: "A pitch deck in your brand style, ready for investors, partners or customers.", tag: "Phase 4" },
];

// The downloadable guide on the Services page (file lives in public/files/)
export const servicesGuide = { href: "/files/PAVORA-What-We-Do.pdf", label: "What We Do at PAVORA (PDF)" };

// Client reviews and testimonials live in src/data/assistant.js

export const whatIDo = [
  "Brand Strategy",
  "Logo & Brand Identity",
  "Flyers & Ads",
  "UI/UX Design in Figma",
  "Website Development (React, Tailwind CSS)",
  "Presentation Design",
];

// Tool tiles on the About page.
// "logo" is optional: drop an official logo file in public/images/tools/
// and put its path here. Without one, the tool's name is shown instead.
// tilt: true turns a flat logo slightly to match the 3D Figma / VS Code icons
// scale: logo size inside its square (1 = full size)
export const tools = [
  { name: "Figma", caption: "UI/UX & prototyping", logo: "/images/figma.webp" },
  { name: "Adobe Photoshop", caption: "Photo editing & mockups", logo: "/images/photoshop.webp", tilt: true, scale: 0.74 },
  { name: "Adobe Illustrator", caption: "Logos & vector art", logo: "/images/illustrator.webp", tilt: true, scale: 0.74 },
  { name: "VS Code", caption: "Writing the code", logo: "/images/vscode.webp", scale: 1.08 },
  { name: "React", caption: "Front-end builds", logo: "/images/react.webp", tilt: true, scale: 0.92 },
  { name: "Tailwind CSS", caption: "Fast, clean styling", logo: "/images/tailwind.webp", tilt: true, scale: 0.95 },
];

// "How I work" cards on the About page
export const process = [
  { title: "Discover", text: "Understand your business, users and goals before a single pixel moves." },
  { title: "Define", text: "Turn research into a clear plan, structure and success measures." },
  { title: "Design", text: "Shape the brand and interface, then test it early and refine it with you." },
  { title: "Deliver", text: "Hand off polished files or ship the live build in React and Tailwind." },
];

export const experience = [
  { role: "Founder", place: "PAVORA, creative technology studio", years: "2026 to now" },
  { role: "Brand & Product Designer", place: "Upwork, clients worldwide", years: "2024 to now" },
  { role: "Brand & Web Designer", place: "Hypsy Agency", years: "2025" },
  { role: "Graphic Designer", place: "Faitheroics Ltd", years: "2024" },
];

// Options in the contact form's "Service" dropdown
export const serviceOptions = [
  "Brand Strategy",
  "Logo & Brand Identity",
  "Flyers & Ads",
  "UI/UX Design in Figma",
  "Website Development",
  "Presentation Design",
  "Something else",
];
