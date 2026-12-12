// ---------------------------------------------------------------
// Your projects. Each one shows as a card on Home and Work, and gets
// its own page at /work/<slug>.
//
// To add a project: copy one block, give it a new "slug", and put its
// pictures in public/images/projects/. To swap a placeholder picture,
// just replace the file (keep the same name) or change the path here.
//
// category must match one of the filter names in src/pages/Work.jsx.
// Use a list, e.g. ["Brand Identity", "Product Design"], to show a
// project under more than one filter.
// tags are the small chips shown on the Home page cards.
// On the project page, the story reads: 01 Challenge (challenge),
// 02 Approach (solution), 03 Outcome (outcome); each is followed by one
// picture from gallery, then finalImage. Leave outcome out to hide it.
// ---------------------------------------------------------------

export const projects = [
  {
    slug: "freshfind-farmers-market",
    title: "FreshFind Farmers Market",
    type: "Website & Mobile UI/UX",
    tags: ["Responsive Web", "UI/UX Design", "Figma", "React", "Tailwind CSS"],
    category: ["Product Design", "Web Development"],
    cover: "/images/projects/freshfind.webp",
    summary: "A local market companion that helps Lagos shoppers find farmers markets, see what's open and in season, and plan their next fresh-food stop.",
    client: "Agodi Challengers (Aptech TechWiz)",
    role: "Product Designer, Team Lead",
    services: "UI/UX Design & Web Development",
    year: "2026",
    tools: "Figma, React, Tailwind CSS",
    link: "https://fresh-find-one.vercel.app/",
    challenge:
      "Market days in Lagos live on flyers, church notice boards and WhatsApp forwards. So it's hard to know which farmers markets are near you, when they open and what's in season. For the Aptech TechWiz brief, our team set out to put all of that in one place.",
    solution:
      "As team lead, I co-designed FreshFind end to end in Figma for desktop and mobile with Omisakin Olawole, from the moodboard and a fresh green design system to every card state. The answer came down to three tools: a Market Directory you can filter by neighbourhood, day or produce; a Produce Guide that shows what's in season and which markets stock it; and Bookmarks with notes to share with family. We then built it with React and Tailwind CSS.",
    outcome:
      "FreshFind is live and works on desktop, tablet and mobile. Shoppers see what's open the moment they land, plan the whole trip from their desk, get one page per market with its schedule and directions, and can ask the FreshFind Assistant for help.",
    coverRatio: 1.346,
    // After 01 Challenge / 02 Approach / 03 Outcome (shown uncropped)
    gallery: [
      { src: "/images/projects/freshfind-desktop.webp", ratio: 1.372 },
      [
        { src: "/images/projects/freshfind-colour.webp", ratio: 1.346 },
        { src: "/images/projects/freshfind-typography.webp", ratio: 1.555 },
        { src: "/images/projects/freshfind-mobile.webp", ratio: 0.787 },
      ],
    ],
    finalImage: { src: "/images/projects/freshfind-market-page.webp", ratio: 1.346 },
  },
  {
    slug: "bizopconnect",
    title: "UI UX Designer for BizOpConnect",
    type: "SaaS Web App & UI/UX",
    tags: ["SaaS", "Dashboard", "UI/UX Design", "Figma"],
    category: "Product Design",
    cover: "/images/projects/bizopconnect.webp",
    coverRatio: 1.179,
    summary: "Run your business. Not your operations. An operations hub where local service businesses manage customers, leads, marketing and their public profile from one dashboard.",
    client: "BizOpConnect",
    role: "Product Designer (UI/UX)",
    services: "UI/UX Design",
    year: "2026",
    tools: "Figma",
    challenge:
      "Small service businesses run on notebooks, spreadsheets and missed calls. Clients sit in one app, leads in an inbox, marketing somewhere else, and the online listing rarely gets updated. Jobs slip, leads go cold, and customers can't find, or trust, the business online.",
    solution:
      "I designed BizOpConnect as one operations hub for local service businesses like pool care, cleaning and landscaping. One dashboard shows jobs, revenue, invoices and new leads at a glance, with a Launch Center that walks new owners through setup. Customers and leads live in one list, with stat cards for the funnel, status tabs and colour-coded tags that show what each job needs next. A business profile and marketplace listing, with live preview, trust badges and a \"Request a Quote\" button, help owners get found online. The visual language is a trustworthy blue on a calm navy frame, set in Poppins.",
    outcome:
      "The result is a complete desktop web app design: onboarding, dashboard, CRM, lead generation, marketing and profiles. A new owner can set up in minutes, not meetings: create an account, describe the business, add services and go live, with storefront, CRM and job scheduling connected and ready.",
    // After 01 Challenge / 02 Approach / 03 Outcome (shown uncropped)
    gallery: [
      [
        { src: "/images/projects/bizopconnect-overview.webp", ratio: 1.218 },
        { src: "/images/projects/bizopconnect-problem.webp", ratio: 1.179 },
      ],
      [
        { src: "/images/projects/bizopconnect-onboarding.webp", ratio: 1.103 },
        { src: "/images/projects/bizopconnect-visual-language.webp", ratio: 1.155 },
      ],
    ],
    finalImage: { src: "/images/projects/bizopconnect-customers.webp", ratio: 1.063 },
  },
  {
    slug: "mosakhub",
    title: "MosakHub Brand Identity",
    type: "Brand Identity & Product Design",
    tags: ["Branding", "Logo Design", "UI/UX Design", "Design System"],
    category: ["Brand Identity", "Product Design"],
    cover: "/images/projects/mosakhub.webp",
    coverRatio: 1.680,
    summary: "The friendly guardian of every deal. A brand identity for a Nigerian marketplace where people buy, sell, hire and earn, with escrow protecting every payment.",
    client: "MosakHub",
    role: "Brand Designer & Product Designer (UI/UX)",
    services: "Brand Identity, Guidelines & Website UI",
    year: "2025",
    tools: "Figma",
    challenge:
      "MosakHub brings shopping, selling, freelance hiring and community into one platform, with escrow holding funds until the buyer confirms delivery. People want the variety of an open marketplace without the fear of paying for something that never arrives. The brand had to hold many services under one roof, win trust in paying online, and carry a new, shorter name: Mosalak Hub became MosakHub.",
    solution:
      "I built the identity around a watchful guardian. The custom rounded wordmark sets Mosak in white for strength and Hub in blue for the connected platform, with an eye hidden in the \u201co\u201d that keeps watch over every deal. Every letter is drawn from one family of circles and softened corners, so it feels friendly at any size. A guardian mascot works alone as the app icon, avatar and favicon. One confident MosakHub Blue leads, with Deep Navy for depth, Signal Amber for deals and Trust Green to confirm money is safe, all set in Inter. The voice is escrow-first: clear, warm and reassuring, like \u201cYour money waits with us.\u201d As the product designer on the team, I also built the MosakHub design system in Figma for the product UI: typography, colour, icons, buttons, inputs, navigation, tables, badges, notifications and overlays.",
    outcome:
      "The result is a complete identity system and brand guidelines: wordmark, construction, mascot, logo system, colour, typography, pattern and icons, and voice, applied across social media, the app, stationery and out-of-home. It feels as friendly as a neighbourhood market and as safe as a bank.",
    // Not live yet: shows a disabled "Live website coming soon" button.
    // When it launches, add link: "https://..." and the button turns on.
    linkSoon: true,
    // After 01 Challenge / 02 Approach / 03 Outcome (shown uncropped)
    gallery: [
      { src: "/images/projects/mosakhub-introduction.webp", ratio: 1.68 },
      [
        { src: "/images/projects/mosakhub-logo.webp", ratio: 1.68 },
        { src: "/images/projects/mosakhub-typography.webp", ratio: 1.68 },
        { src: "/images/projects/mosakhub-colour.webp", ratio: 1.680 },
      ],
    ],
    finalImage: { src: "/images/projects/mosakhub-guidelines.webp", ratio: 1.68 },
  },
  {
    slug: "hypsy-brand-guidelines",
    title: "Hypsy Agency Brand Identity",
    type: "Brand Identity & Guidelines",
    tags: ["Branding", "Logo Design", "Brand Guidelines", "Typography"],
    category: "Brand Identity",
    cover: "/images/projects/hypsy.webp",
    coverRatio: 1.783,
    summary: "A bold, friendly identity for Hypsy Agency, a brand that makes Instagram engagement simple.",
    client: "Hypsy Agency",
    role: "Brand Designer",
    services: "Brand Identity & Guidelines",
    year: "2025",
    tools: "CorelDRAW",
    challenge:
      "Hypsy Agency helps people grow their engagement on Instagram. It needed an identity that feels as quick and social as the app it lives on, and that works everywhere it shows up: posters, merch, the website and the app icon on a phone.",
    solution:
      "I built the logo around a flowing, brush-style \u201ch\u201d paired with a clean \u201cypsy\u201d wordmark, with a clear-space rule that keeps it easy to spot. The palette runs from deep plum to bright violet, with colour versions for light and dark backgrounds, and the type is Poppins in Bold and Regular.",
    outcome:
      "The result is a complete brand guideline covering the logo, clear space, colour, typography and supergraphic, shown in use on street posters, a T-shirt, the website and an app icon.",
    // After 01 Challenge / 02 Approach / 03 Outcome (shown uncropped)
    gallery: [
      { src: "/images/projects/hypsy-clear-space.webp", ratio: 1.783 },
      [
        { src: "/images/projects/hypsy-colour.webp", ratio: 1.783 },
        { src: "/images/projects/hypsy-typography.webp", ratio: 1.783 },
      ],
      { src: "/images/projects/hypsy-posters.webp", ratio: 1.783 },
    ],
    finalImage: { src: "/images/projects/hypsy-app.webp", ratio: 1.783 },
    // Full guidelines in the protected viewer (no PDF on the site)
    guidelines: { path: "/decks/hypsy", pages: 13, ratio: 2560 / 1436 },
  },
  {
    slug: "usecase-labs",
    title: "UseCase Labs Brand Identity",
    type: "Brand Identity & Guidelines",
    tags: ["Branding", "Logo Design", "Brand Guidelines", "Consultancy"],
    category: "Brand Identity",
    cover: "/images/projects/usecase-labs.webp",
    coverRatio: 1.601,
    summary: "An identity for UseCase Labs, a consultancy that helps businesses get more value from what they've already built. One idea can do more.",
    client: "UseCase Labs",
    role: "Brand Designer",
    services: "Brand Identity & Guidelines",
    year: "2025",
    tools: "CorelDRAW",
    challenge:
      "UseCase Labs works with fintech, blockchain, healthcare and other innovation-driven companies to find hidden use cases for products they already have, and take them into new markets. The brand had to explain a big idea simply: one solution can solve many problems.",
    solution:
      "The logomark joins the \u201ca\u201d and \u201cs\u201d of \u201cCase\u201d into an infinity loop, so the name itself says limitless possibilities while staying easy to read. Imperial Purple leads, with Black Shadow and Light Chrome for contrast, and Helvetica Neue keeps the type clean and confident. The loop becomes a repeating pattern across every touchpoint, carried by the line \u201cOne idea can do more!\u201d",
    outcome:
      "The guidelines cover the brand story, logo concept, primary logo, colour versions, typography and colour theory, applied to stationery, an app icon, merch, a billboard, street banners and posters.",
    // After 01 Challenge / 02 Approach / 03 Outcome (shown uncropped)
    gallery: [
      { src: "/images/projects/usecase-labs-logo-concept.webp", ratio: 1.601 },
      [
        { src: "/images/projects/usecase-labs-logo-colour.webp", ratio: 1.601 },
        { src: "/images/projects/usecase-labs-colour.webp", ratio: 1.601 },
      ],
      { src: "/images/projects/usecase-labs-stationery.webp", ratio: 1.601 },
    ],
    finalImage: { src: "/images/projects/usecase-labs-billboard.webp", ratio: 1.601 },
    guidelines: { path: "/decks/usecase-labs", pages: 12, ratio: 838.872 / 524.016 },
  },
  {
    slug: "klickbyte",
    title: "KlickByte Brand Identity",
    type: "Brand Identity & Guidelines",
    tags: ["Branding", "Logo Design", "Brand Guidelines", "Pattern"],
    category: "Brand Identity",
    cover: "/images/projects/klickbyte.webp",
    coverRatio: 1,
    summary: "A sharp, modern identity for KlickByte, built on a geometric K mark in bold orange and deep charcoal.",
    client: "KlickByte",
    role: "Brand Designer",
    services: "Brand Identity & Guidelines",
    year: "2025",
    tools: "CorelDRAW",
    challenge:
      "KlickByte needed an identity that feels confident and creative, with a mark simple enough to work as an app icon and strong enough to carry the whole brand. The message behind it: encourage flexibility and creativity, and earn people's trust.",
    solution:
      "I constructed the K mark from one sharp angle and a single curve, with exact construction points, and paired it with a clean wordmark drawn on a grid. The palette is Orange, Shark, White and Pale Gray, with Orange to White and Shark to Pale Gray gradients. One type family runs from Thin to Extra Bold, and the mark's angle and curve repeat as a bold pattern.",
    outcome:
      "The guidelines cover logo construction, colour, gradients, logo versions, the app icon, typography and pattern, shown on T-shirts, business cards, an exhibition banner and mobile screens.",
    // After 01 Challenge / 02 Approach / 03 Outcome (shown uncropped)
    gallery: [
      { src: "/images/projects/klickbyte-construction.webp", ratio: 1 },
      [
        { src: "/images/projects/klickbyte-colour.webp", ratio: 1 },
        { src: "/images/projects/klickbyte-typography.webp", ratio: 1 },
      ],
      { src: "/images/projects/klickbyte-apparel.webp", ratio: 1 },
    ],
    finalImage: { src: "/images/projects/klickbyte-mobile.webp", ratio: 1 },
    guidelines: { path: "/decks/klickbyte", pages: 16, ratio: 1 },
  },
  {
    slug: "socius-cybersecurity-dashboard",
    title: "SOCius Cybersecurity Dashboard",
    type: "SaaS Dashboard & UI/UX",
    tags: ["SaaS", "Cybersecurity", "Dashboard", "Figma"],
    category: "Product Design",
    cover: "/images/projects/socius.webp",
    coverRatio: 1.278,
    summary: "A real-time cybersecurity dashboard that helps security teams track threats, manage alerts and turn raw data into clear actions.",
    client: "SOCius",
    role: "UI/UX Designer",
    services: "SaaS Dashboard Design & Prototyping",
    year: "2026",
    tools: "Figma",
    challenge:
      "Security teams deal with large volumes of alerts every day. Too much data and too many alerts overwhelm them, slow down their response and keep security reactive. SOCius needed a dashboard that makes the most important information easy to spot, so teams can act on real threats first.",
    solution:
      "I started by studying how security teams monitor threats and manage alerts, then worked in four stages over about five weeks: research, wireframes, design and iteration. The dashboard turns raw data into prioritised threats with risk scoring and trend charts. Total alerts, critical incidents and analysts online sit at the top, with firewall activity, alert volume, a weekly breakdown, operations and a live alert queue below. A dark interface with one bright lime accent keeps attention on what matters, and Aeonik in three weights keeps alerts and data easy to scan.",
    outcome:
      "The result is a clear SaaS dashboard design and clickable prototype, on desktop and mobile, that helps security teams make faster, safer decisions.",
    // After 01 Challenge / 02 Approach / 03 Outcome (shown uncropped)
    gallery: [
      { src: "/images/projects/socius-problem.webp", ratio: 0.841 },
      [
        { src: "/images/projects/socius-process.webp", ratio: 1.507 },
        { src: "/images/projects/socius-typography.webp", ratio: 0.519 },
        { src: "/images/projects/socius-design.webp", ratio: 1.226 },
      ],
    ],
    finalImage: { src: "/images/projects/socius-mobile.webp", ratio: 1.684 },
  },
  {
    slug: "spendcraft-expense-dashboard",
    title: "SpendCraft Expense Dashboard",
    type: "Fintech Dashboard & UI/UX",
    tags: ["Fintech", "Dashboard", "UI/UX Design", "Figma"],
    category: "Product Design",
    cover: "/images/projects/spendcraft.webp",
    coverRatio: 1.33,
    summary: "A personal finance dashboard that sorts expenses automatically and turns spending data into simple insights, so people can see where their money goes and plan better.",
    client: "SpendCraft",
    role: "UI/UX Designer",
    services: "Web Dashboard Design",
    year: "2026",
    tools: "Figma",
    challenge:
      "Most people don't know exactly where their money goes each month. Writing down every expense is tiring, and it's easy to go over budget without noticing. SpendCraft links to the user's bank accounts and sorts expenses automatically, and it needed a dashboard that makes all that data easy to understand and act on.",
    solution:
      "Before designing, I studied how people track daily spending and what makes it hard to stay within a budget. The dashboard opens with total balance, income, expenses and savings, followed by a Money Flow chart, the monthly budget by category, saving goals with progress bars and a daily spending limit. Real-time spending alerts and personalised saving and investment suggestions help users stay on track. A Transactions screen groups every payment by month with filters for status, method, date, amount and type, and a Savings Goals page tracks each goal from start to finish. One confident purple on a light canvas keeps the interface calm, with a switch for dark mode.",
    outcome:
      "The result is a fintech dashboard design, with a matching app icon, that turns spending data into simple, useful insights and helps users plan their money better.",
    // After 01 Challenge / 02 Approach / 03 Outcome (shown uncropped)
    gallery: [
      { src: "/images/projects/spendcraft-dashboard.webp", ratio: 1.268 },
      [
        { src: "/images/projects/spendcraft-transactions.webp", ratio: 1.123 },
        { src: "/images/projects/spendcraft-goals.webp", ratio: 1.33 },
      ],
    ],
    finalImage: { src: "/images/projects/spendcraft-app-icon.webp", ratio: 1.175 },
  },
  {
    slug: "syncra-ai-voice-assistant",
    title: "Syncra AI Voice Assistant",
    type: "Mobile App UI/UX",
    tags: ["Mobile App", "AI", "UI/UX Design", "Figma"],
    category: "Product Design",
    cover: "/images/projects/syncra.webp",
    coverRatio: 4 / 3,
    summary: "An AI voice assistant app that lets people get everyday tasks done with simple voice commands, designed to feel friendly instead of technical.",
    client: "Syncra",
    role: "UI/UX Designer",
    services: "Mobile App UI/UX & Prototyping",
    year: "2025",
    tools: "Figma",
    challenge:
      "Syncra lets people handle everyday tasks with their voice, from writing notes to scheduling meetings. Voice assistants can feel technical and unpredictable, so the challenge was to make AI voice control feel simple and friendly for everyday users, with nothing to learn before they start talking.",
    solution:
      "I designed the full mobile app in Figma, from user flows and wireframes to high-fidelity screens and an interactive prototype. Everything is built around a clean, dark interface with one glowing voice button, so the main action is always obvious. The home screen greets users by name and offers quick starts like generating an image, creating a document, scheduling a meeting or writing a note, and the listening screen shows the request in text while Syncra works on it, so users know they were understood.",
    outcome:
      "The result is a mobile app design with a smooth voice command flow, from sign up to a finished task, with responsive layouts and accessible screens ready for developers to build.",
    // After 01 Challenge / 02 Approach / 03 Outcome (shown uncropped)
    gallery: [
      { src: "/images/projects/syncra-screens.webp", ratio: 4 / 3 },
      { src: "/images/projects/syncra-closeup.webp", ratio: 4 / 3 },
    ],
    finalImage: { src: "/images/projects/syncra-rail.webp", ratio: 4 / 3 },
  },
  {
    slug: "visioai-landing-page",
    title: "VisioAI Landing Page",
    type: "Landing Page & Web UI/UX",
    tags: ["Landing Page", "AI", "UI/UX Design", "Figma"],
    category: "Product Design",
    cover: "/images/projects/visioai.webp",
    coverRatio: 4 / 3,
    summary: "A landing page for an AI consulting company that explains complex AI services in plain words and guides visitors to book a consultation.",
    client: "VisioAI",
    role: "UI/UX Designer",
    services: "Landing Page Design",
    year: "2025",
    tools: "Figma",
    challenge:
      "VisioAI is an AI consulting company that needed a landing page to present its services online. AI consulting is hard to explain, and most business owners don't want to read about models and data pipelines. They want to know what VisioAI can do for their business and how to get started.",
    solution:
      "I designed the full landing page in Figma, starting with wireframes to agree the structure before any visual design. The hero leads with “Visionary Intelligence” and one clear Free Consultation button. Short sections then walk visitors through the services, from automation and AI chatbots to data analytics and AI strategy, the industries VisioAI serves and the numbers behind its work, all easy to scan. A warm orange gradient on a clean, light canvas gives the brand energy without feeling cold or technical.",
    outcome:
      "The result is a clean, modern landing page that explains AI consulting at a glance, with clear calls to action that guide visitors to get in touch. It was delivered as an organised Figma file, ready for development.",
    // After 01 Challenge / 02 Approach / 03 Outcome (shown uncropped)
    gallery: [
      { src: "/images/projects/visioai-mockup-1.webp", ratio: 4 / 3 },
      { src: "/images/projects/visioai-mockup-2.webp", ratio: 4 / 3 },
    ],
    finalImage: { src: "/images/projects/visioai-homepage.webp", ratio: 4 / 3 },
  },
  {
    slug: "power-station-pitch-deck",
    title: "Power Station Pitch Deck",
    type: "Pitch Deck",
    tags: ["Presentation Design", "Pitch Deck", "Figma"],
    category: "Presentations",
    cover: "/images/projects/power-station.webp",
    coverRatio: 16 / 9,
    summary: "A 14-slide pitch deck for Power Station, a coffeehouse, bar and live music podcast studio in one venue, covering the concept, market, revenue model and use of funds.",
    tools: "Figma",
    // Opens in the slide viewer (no PDF on the site)
    deck: { path: "/decks/power-station", pages: 14, ratio: 16 / 9 },
  },
  {
    slug: "balko-pitch-deck",
    title: "Balko Pitch Deck",
    type: "Pitch Deck",
    tags: ["Presentation Design", "Pitch Deck", "Data Visualisation", "Figma"],
    category: "Presentations",
    cover: "/images/projects/balko.webp",
    coverRatio: 16 / 9,
    summary: "A 19-slide seed deck for Balko, plug-in balcony solar for renters in Germany, with clear numbers, a four-step product story and a warm sun-inspired look.",
    tools: "Figma",
    // Opens in the slide viewer (no PDF on the site)
    deck: { path: "/decks/balko", pages: 19, ratio: 16 / 9 },
  },
  {
    slug: "jekalo-pitch-deck",
    title: "Jekalo Investor Deck",
    type: "Pitch Deck",
    tags: ["Presentation Design", "Pitch Deck", "Data Visualisation", "Figma"],
    category: "Presentations",
    cover: "/images/projects/jekalo.webp",
    coverRatio: 16 / 9,
    summary: "A 21-slide investor deck for Jekalo, shared staff rides that get Lagos teams to work on time, from the commute problem to traction, team and roadmap.",
    tools: "Figma",
    // Opens in the slide viewer (no PDF on the site)
    deck: { path: "/decks/jekalo", pages: 21, ratio: 16 / 9 },
  },
  {
    slug: "sooner-health-pitch-deck",
    title: "Sooner Health Pitch Deck",
    type: "Pitch Deck",
    tags: ["Presentation Design", "Pitch Deck", "Data Visualisation", "Figma"],
    category: "Presentations",
    cover: "/images/projects/sooner-health.webp",
    coverRatio: 16 / 9,
    summary: "A 12-slide pitch deck for Sooner Health, a referral platform that helps patients see a specialist in weeks, not months.",
    tools: "Figma",
    // Opens in the slide viewer (no PDF on the site)
    deck: { path: "/decks/sooner-health", pages: 12, ratio: 16 / 9 },
  },
  {
    slug: "techne-pitch-deck",
    title: "Techne Pitch Deck",
    type: "Pitch Deck",
    tags: ["Presentation Design", "Pitch Deck", "Figma"],
    category: "Presentations",
    cover: "/images/projects/techne.webp",
    coverRatio: 16 / 9,
    summary: "A 12-slide pitch deck for Techne, an IT infrastructure company, covering the problem, solution, business model, team, pricing and global reach.",
    tools: "Figma",
    // Opens in the slide viewer (no PDF on the site)
    deck: { path: "/decks/techne", pages: 12, ratio: 16 / 9 },
  },
  {
    slug: "afihan-pitch-deck",
    title: "Afihan Pitch Deck",
    type: "Pitch Deck",
    tags: ["Presentation Design", "Pitch Deck", "Figma"],
    category: "Presentations",
    cover: "/images/projects/afihan.webp",
    coverRatio: 16 / 9,
    summary: "A 9-slide pitch deck for Afihan, interactive screens for banks, malls and museums, with the problem, product, revenue streams, traction and team.",
    tools: "Figma",
    // Opens in the slide viewer (no PDF on the site)
    deck: { path: "/decks/afihan", pages: 9, ratio: 16 / 9 },
  },
  {
    slug: "ecotransit-pitch-deck",
    title: "EcoTransit Pitch Deck",
    type: "Pitch Deck",
    tags: ["Presentation Design", "Pitch Deck", "Figma"],
    category: "Presentations",
    cover: "/images/projects/ecotransit.webp",
    coverRatio: 16 / 9,
    summary: "A 9-slide pitch deck for EcoTransit, a sustainable transport startup, in a clean light layout with bold orange highlights.",
    tools: "Figma",
    // Opens in the slide viewer (no PDF on the site)
    deck: { path: "/decks/ecotransit", pages: 9, ratio: 16 / 9 },
  },
  {
    slug: "marketing-business-plan-pitch-deck",
    title: "Marketing Business Plan Pitch Deck",
    type: "Pitch Deck",
    tags: ["Presentation Design", "Pitch Deck", "Data Visualisation", "Figma"],
    category: "Presentations",
    cover: "/images/projects/marketing-plan-deck.webp",
    coverRatio: 16 / 9,
    summary: "A 20-slide pitch deck for a marketing business plan: the vision, the market gap, the value proposition, the growth plan and the numbers, in a dark, high-contrast style.",
    client: "Concept project",
    year: "2026",
    tools: "Figma",
    // Opens in the slide viewer (no PDF on the site). Pages live in
    // public/decks/marketing-plan as 01.webp (2560px) and 01-1280.webp (phones).
    deck: { path: "/decks/marketing-plan", pages: 20, ratio: 16 / 9 },
  },
];
