// ---------------------------------------------------------------
// Services, testimonials and About-page lists. Edit the text freely.
// ---------------------------------------------------------------

// "art" picks which illustration shows next to the service:
// "web", "brand", "mobile" or "deck" (see src/components/Mockups.jsx)
// Services, grouped the way most projects run: Design, then Build, then Visibility.
// Home page shows "summary", the Services page shows the longer "details".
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
        details: "Your brand is more than a logo. We design the logo, colours and fonts that tell your story, then put them in simple guidelines so your brand looks the same on every flyer, website and post.",
      },
      {
        icon: "interface",
        title: "UI/UX Design",
        summary: "Websites and apps designed screen by screen, with a clickable prototype you can try before anything is built.",
        details: "We design every screen of your website or app so it is simple to use and good to look at. You get a clickable prototype to try on your phone or computer before anything is built.",
      },
      {
        icon: "deck",
        title: "Presentation Design",
        summary: "Pitch decks that tell your story clearly and look like your brand, ready for investors, partners and customers.",
        details: "We turn your idea into a pitch deck that is clear, easy to follow and in your brand style, so investors, partners and customers understand it in minutes.",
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
        details: "We turn your design into a clean, fast and secure website that works on every phone, tablet and computer. We test everything carefully and launch it for you.",
      },
      {
        icon: "webapp",
        title: "Web Apps & Dashboards",
        summary: "Dashboards, client portals and simple web apps, designed and built so you can run more of your business in one place.",
        details: "We design and build dashboards, client portals and simple web apps around the way your business works, so your team and your customers can do more in one place.",
      },
      {
        icon: "security",
        title: "Website Care & Security",
        summary: "Updates, fixes and security checks after launch, so your website stays fast, safe and working.",
        details: "After launch we keep your website up to date, fix anything that breaks and check it for security weak spots, so it stays fast, safe and working for your visitors.",
      },
    ],
  },
  {
    number: "03",
    title: "Visibility",
    line: "How people find and remember you.",
    services: [
      {
        icon: "strategy",
        title: "Brand Strategy",
        summary: "We get clear on your audience, your goals and what makes you different, so every design speaks to the right people.",
        details: "Before we design anything, we get clear on who you are speaking to, what you want to achieve and what makes you different. That direction shapes every design that follows.",
      },
      {
        icon: "ads",
        title: "Flyers & Ads",
        summary: "Flyers, social media ads and campaign visuals that get your brand seen, even before you have a website.",
        details: "Flyers, posters, social media ads and campaign visuals that keep your brand consistent and put it in front of the right people, even before you have a website.",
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

// The step-by-step process on the Services page (and the short version on Home).
// fromYou: what the client brings. youGet: what they walk away with.
// visual: which live card is drawn next to the step (brand, design, build, pitch).
export const processSteps = [
  {
    short: "Brand",
    title: "Start with your brand.",
    text: "Your logo is the foundation. Your website, social media and presentations are all built around it, so it always comes first.",
    quote: "We get to know your idea, your audience and what makes you different before we design anything.",
    fromYou: ["Your idea and what makes you different", "Who your customers are", "Feedback on the logo concepts"],
    youGet: ["Brand vision, personality and tone of voice", "Your logo shown in real-life mockups", "Colours, fonts and brand guidelines", "Final logo files, plus flyers and ads if you want them"],
    visual: "brand",
  },
  {
    short: "Design",
    title: "See it before it's built.",
    text: "We design your website or app in Figma, page by page for desktop and phone, so you can click through it before any code is written.",
    quote: "You click through your website like it's already live, and your feedback shapes every page.",
    fromYou: ["The pages, features and goals you have in mind", "Your feedback at each review"],
    youGet: ["Sitemap and user flows", "Every page designed for desktop and mobile", "A clickable prototype", "A design that's ready to build"],
    visual: "design",
  },
  {
    short: "Build",
    title: "Build it and launch it.",
    text: "If you want to go live, the Figma design becomes a fast website that works on phones, tablets and computers.",
    quote: "What you approved in Figma is what goes live.",
    fromYou: ["Your final text and images", "Access to your domain, or help picking one"],
    youGet: ["Every page built to match the design", "Contact forms and animations", "Testing on different devices and browsers", "Launch, a walkthrough and support after launch"],
    visual: "build",
  },
  {
    short: "Pitch",
    title: "Pitch it with confidence.",
    text: "When you're ready to show your business to investors, partners or customers, we design the deck in your brand style.",
    quote: "Your story, your brand and your website, all in one deck.",
    fromYou: ["Who you're pitching to and why", "Your key facts and numbers"],
    youGet: ["A clear story outline", "Every slide in your brand style", "Website mockups, charts and images", "A deck ready to share or present"],
    visual: "pitch",
  },
];

// "What working with me feels like" on the Services page
export const workingTogether = [
  { title: "One person, start to finish", text: "You talk to the person who designs and builds your brand. No hand-offs between freelancers, and nothing lost along the way." },
  { title: "You see it early", text: "Logo concepts in mockups, then a clickable prototype. You see the work before it's final, so your feedback shapes it." },
  { title: "Clear steps", text: "You always know which step we're on and what comes next. Start with the logo and stop after any step." },
  { title: "It's yours at the end", text: "Final logo files, brand guidelines, designs and your live website all belong to you." },
];

// The downloadable guide on the Services page (file lives in public/files/)
export const servicesGuide = { href: "/files/PAVORA-What-We-Do.pdf", label: "What We Do at PAVORA (PDF)" };

// Client reviews and testimonials live in src/data/assistant.js

export const whatIDo = [
  "Brand Strategy",
  "Logo & Brand Identity",
  "Flyers & Ads",
  "UI/UX Design in Figma",
  "Website Development",
  "Web Apps & Dashboards",
  "Website Care & Security",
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
];

// "How I work" cards on the About page
export const process = [
  { title: "Discover", text: "Understand your business, users and goals before a single pixel moves." },
  { title: "Define", text: "Turn research into a clear plan, structure and success measures." },
  { title: "Design", text: "Shape the brand and interface, then test it early and refine it with you." },
  { title: "Deliver", text: "Hand off polished files, or build and launch the live website for you." },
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
