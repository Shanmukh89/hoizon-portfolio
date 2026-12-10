export type ProjectCategory =
  | "Custom Software"
  | "Web Development"
  | "AI & Chatbots";

export interface ProjectScreenshot {
  label: string;
  title: string;
  description?: string;
  src: string;
  alt: string;
  urlLabel?: string;
}

export interface ProjectCardTheme {
  bg: string;
  fg: string;
  muted: string;
  tagBg: string;
  tagBorder: string;
  btnBg: string;
  btnFg: string;
  frameBg: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  tabLabel: string;
  title: string;
  category: ProjectCategory;
  ownershipContext: string;
  year: string;
  role: string;
  liveUrl: string;
  liveHost: string;
  shortProblem: string;
  overview: string;
  problemStatement: string;
  solutionApproach: string;
  keyFeatures: string[];
  services: string[];
  stack: string[];
  deliverables: string[];
  resultsNote: string;
  visualVariant: "gelafehaus" | "portfolio" | "websitesupportbot";
  hasPendingDetails: boolean;
  cardTheme: ProjectCardTheme;
  heroScreenshot: ProjectScreenshot;
  featureScreens: ProjectScreenshot[];
  customerViews?: ProjectScreenshot[];
  adminViews?: ProjectScreenshot[];
  mobileScreens?: ProjectScreenshot[];
}

export const projects: ProjectItem[] = [
  {
    slug: "gelafehaus",
    index: "01",
    tabLabel: "Gelafehaus",
    title: "Gelafehaus",
    category: "Custom Software",
    ownershipContext: "Hospitality & Kitchen Operations",
    year: "2026",
    role: "Design & Full-Stack Build",
    liveUrl: "https://gelafehaus-prev.shanmukareddygarugu.workers.dev/",
    liveHost: "gelafehaus-prev.shanmukareddygarugu.workers.dev",
    shortProblem:
      "Online burger ordering for customers with counter pickup or Rapido driver handoff, paired with a live kitchen board.",
    overview:
      "Gelafehaus is a web-based ordering and kitchen operations app built for a made-to-order burger kitchen. Customers browse categories, search the menu, and order for counter pickup or Rapido driver handoff, while staff manage live orders, stock availability, offers, and daily Cash/UPI insights from an authenticated admin portal.",
    problemStatement:
      "Busy burger kitchens lose orders and slow down service when counter pickups, table orders, and delivery handoffs are tracked across paper slips and disconnected spreadsheets.",
    solutionApproach:
      "We built a customer ordering web app (/ and /menu with search and Burgers, Sides, Shakes, Drinks categories) connected to a staff Kitchen & Admin portal (/admin) featuring a Live Orders Board, Menu Manager, Offers, Today's Overview, and Insights.",
    keyFeatures: [
      "Category-filtered customer menu (Burgers, Sides, Shakes, Drinks) with instant search",
      "Counter pickup or Rapido driver booking handoff after order readiness",
      "Live Orders Board with Received, Preparing, Ready, and Completed columns plus All / Table / Website filters",
      "Menu Manager with inline pricing and instant In Stock / Sold Out toggles",
      "Today's Overview and Insights tracking Paid Revenue, Cash, and UPI orders",
    ],
    services: ["Custom Software & Apps"],
    stack: ["Next.js", "TypeScript", "Supabase", "Cloudflare Workers"],
    deliverables: [
      "Customer ordering web app",
      "Kitchen Live Orders Board",
      "Menu Manager & Offers portal",
      "Daily Today & Insights analytics",
    ],
    resultsNote:
      "Unified customer ordering and kitchen operations in one fast Cloudflare-hosted web app — giving customers instant menu search and pickup or Rapido handoff, and giving staff real-time order boards, stock toggles, and Cash/UPI daily totals.",
    visualVariant: "gelafehaus",
    hasPendingDetails: true,
    cardTheme: {
      bg: "#D94E24",
      fg: "#FFFFFF",
      muted: "rgba(255, 255, 255, 0.86)",
      tagBg: "rgba(0, 0, 0, 0.18)",
      tagBorder: "rgba(255, 255, 255, 0.24)",
      btnBg: "#12100E",
      btnFg: "#FFFFFF",
      frameBg: "#1A1715",
    },
    heroScreenshot: {
      label: "Customer Menu",
      title: "Live Burger & Sides Menu",
      src: "/work/gelafehaus/menu-desktop.jpg",
      alt: "Gelafehaus online menu showing Truffle Royale and BBQ Beast burgers with category tabs and search",
      urlLabel: "gelafehaus-prev.../menu",
    },
    featureScreens: [
      {
        label: "Feature 01",
        title: "Made-to-Order Customer Entry",
        description:
          "Customers land on a focused entry screen explaining counter pickup or Rapido driver booking and jump straight into the menu.",
        src: "/work/gelafehaus/home-desktop.jpg",
        alt: "Gelafehaus customer landing screen with Order online button",
        urlLabel: "gelafehaus-prev.../",
      },
      {
        label: "Feature 02",
        title: "Live Orders Kitchen Board",
        description:
          "Staff track orders across Received, Preparing, Ready, and Completed columns with All, Table, and Website source filters.",
        src: "/work/gelafehaus/admin-orders-desktop.jpg",
        alt: "Gelafehaus Live Orders Board with Received, Preparing, Ready, and Completed columns",
        urlLabel: "gelafehaus-prev.../admin",
      },
      {
        label: "Feature 03",
        title: "Menu Manager & Stock Toggles",
        description:
          "Authorized staff edit item prices inline and toggle items between In Stock and Sold Out across Burgers, Sides, Shakes, and Drinks.",
        src: "/work/gelafehaus/admin-menu-manager-desktop.jpg",
        alt: "Gelafehaus Menu Manager listing burgers, sides, shakes, and drinks with In Stock toggles",
        urlLabel: "gelafehaus-prev.../admin/menu",
      },
    ],
    customerViews: [
      {
        label: "Customer · Entry",
        title: "Ordering Landing Page",
        src: "/work/gelafehaus/home-desktop.jpg",
        alt: "Gelafehaus customer home page",
        urlLabel: "gelafehaus-prev.../",
      },
      {
        label: "Customer · Menu",
        title: "Category & Search Menu",
        src: "/work/gelafehaus/menu-desktop.jpg",
        alt: "Gelafehaus customer menu view",
        urlLabel: "gelafehaus-prev.../menu",
      },
    ],
    adminViews: [
      {
        label: "Admin · Kitchen",
        title: "Live Orders Board",
        src: "/work/gelafehaus/admin-orders-desktop.jpg",
        alt: "Gelafehaus admin Live Orders Board",
        urlLabel: "gelafehaus-prev.../admin",
      },
      {
        label: "Admin · Catalog",
        title: "Menu Manager",
        src: "/work/gelafehaus/admin-menu-manager-desktop.jpg",
        alt: "Gelafehaus admin Menu Manager",
        urlLabel: "gelafehaus-prev.../admin/menu",
      },
      {
        label: "Admin · Daily",
        title: "Today's Overview",
        src: "/work/gelafehaus/admin-today-desktop.jpg",
        alt: "Gelafehaus admin Today's Overview",
        urlLabel: "gelafehaus-prev.../admin/today",
      },
      {
        label: "Admin · Analytics",
        title: "Cash & UPI Insights",
        src: "/work/gelafehaus/admin-insights-desktop.jpg",
        alt: "Gelafehaus admin Insights screen",
        urlLabel: "gelafehaus-prev.../admin/insights",
      },
    ],
    mobileScreens: [
      {
        label: "Mobile · 390px",
        title: "Customer Entry (Mobile)",
        src: "/work/gelafehaus/home-mobile.jpg",
        alt: "Gelafehaus mobile landing screen at 390px width",
      },
      {
        label: "Mobile · 390px",
        title: "Customer Menu (Mobile)",
        src: "/work/gelafehaus/menu-mobile.jpg",
        alt: "Gelafehaus mobile menu view at 390px width",
      },
    ],
  },
  {
    slug: "portfolio",
    index: "02",
    tabLabel: "Portfolio",
    title: "Portfolio",
    category: "Web Development",
    ownershipContext: "Founder Studio Site",
    year: "2026",
    role: "Design & Development",
    liveUrl: "https://sanmuk-portfolio.vercel.app/",
    liveHost: "sanmuk-portfolio.vercel.app",
    shortProblem:
      "A high-contrast creative developer portfolio showcasing shipped web apps, case studies, and direct project inquiries.",
    overview:
      "Built for Shanmukh as a fast, editorial-style developer portfolio. It pairs a bold split-screen typographic hero with a structured Selected Works showcase (Storiq, Lucent, Auditr), dedicated /works/[slug] case study pages, and direct contact links.",
    problemStatement:
      "Prospective clients and hiring teams needed a scannable, personality-driven site that puts shipped web apps and case studies front and center without clutter.",
    solutionApproach:
      "We designed a monochrome editorial layout with a live availability ticker, real-time IST clock, Selected Works showcase with device mockups, and dedicated /works/[slug] breakdown pages.",
    keyFeatures: [
      "Split-screen typographic hero with live IST clock and availability status",
      "Selected Works showcase featuring Storiq, Lucent, and Auditr",
      "Dedicated /works/[slug] case study pages with industry and deliverables breakdown",
      "Direct routing to Email, Contra, GitHub, LinkedIn, WhatsApp, and Resume PDF",
    ],
    services: ["Smart Websites"],
    stack: ["Next.js", "React", "TypeScript", "Vercel"],
    deliverables: [
      "Editorial portfolio homepage",
      "Selected Works showcase",
      "Individual /works/[slug] case study pages",
      "About, skills & direct inquiry footer",
    ],
    resultsNote:
      "Delivered a sharp, fast-loading developer portfolio that puts real shipped software and case studies front and center, with direct paths to email, socials, and resume.",
    visualVariant: "portfolio",
    hasPendingDetails: false,
    cardTheme: {
      bg: "#ECEAE4",
      fg: "#0A0A0B",
      muted: "#2E2E34",
      tagBg: "rgba(10, 10, 11, 0.08)",
      tagBorder: "rgba(10, 10, 11, 0.16)",
      btnBg: "#0A0A0B",
      btnFg: "#F2F2F0",
      frameBg: "#161618",
    },
    heroScreenshot: {
      label: "Homepage Hero",
      title: "Editorial Split-Screen Hero",
      src: "/work/portfolio/hero-desktop.jpg",
      alt: "Shanmukh Creative Developer portfolio hero with live IST time and availability ticker",
      urlLabel: "sanmuk-portfolio.vercel.app",
    },
    featureScreens: [
      {
        label: "Feature 01",
        title: "Selected Works Showcase",
        description:
          "Storiq, Lucent, and Auditr presented in a sticky two-column layout pairing project summaries with device-framed previews.",
        src: "/work/portfolio/works-desktop.jpg",
        alt: "Selected Works section showing Storiq, Lucent, and Auditr previews",
        urlLabel: "sanmuk-portfolio.vercel.app/#works",
      },
      {
        label: "Feature 02",
        title: "Dedicated Case Study Pages",
        description:
          "Each project opens at /works/[slug] with industry context, build summary, service list, and full-width product screens.",
        src: "/work/portfolio/case-study-desktop.jpg",
        alt: "Storiq case study page on sanmuk-portfolio.vercel.app",
        urlLabel: "sanmuk-portfolio.vercel.app/works/storiq",
      },
      {
        label: "Feature 03",
        title: "About & Capabilities",
        description:
          "A concise founder story covering UI/UX, software development, and machine learning alongside direct social and resume links.",
        src: "/work/portfolio/about-desktop.jpg",
        alt: "About section on Shanmukh portfolio",
        urlLabel: "sanmuk-portfolio.vercel.app/#about",
      },
    ],
  },
  {
    slug: "websitesupportbot",
    index: "03",
    tabLabel: "Support Bot",
    title: "Website Support Bot",
    category: "AI & Chatbots",
    ownershipContext: "Hoizon Product Build (Ragify)",
    year: "2026",
    role: "AI & Product Build",
    liveUrl: "https://website-support-bot.vercel.app/",
    liveHost: "website-support-bot.vercel.app",
    shortProblem:
      "An AI storefront assistant (Ragify) that turns any store's public pages into a 24/7 grounded support agent.",
    overview:
      "Ragify (WebsiteSupportBot) lets users paste a store URL to index its public pages and launch an autonomous support chat agent. Visitors ask natural-language questions about products, sizing, delivery, and returns and receive answers grounded in the store's own pages.",
    problemStatement:
      "Shoppers leave storefronts when product availability, sizing, delivery timelines, and return policies are buried across multiple pages.",
    solutionApproach:
      "We built a dark-themed SaaS web app with a three-step onboarding flow (Connect URL, Ask, Get Grounded Answers), an interactive hero chat preview, authentication (/auth), and an FAQ and agent-creation flow.",
    keyFeatures: [
      "One-URL knowledge base ingestion from public storefront pages",
      "Strictly grounded product, stock, delivery, and return Q&A in natural language",
      "Interactive hero chat preview demonstrating live store connection",
      "Account authentication (/auth) and Create Agent onboarding flow",
    ],
    services: ["Customer Support Chatbots"],
    stack: ["Next.js", "React", "RAG / Vector Search", "Vercel"],
    deliverables: [
      "SaaS landing page & interactive hero preview",
      "URL ingestion & RAG Q&A pipeline",
      "Auth & Create Agent workflow",
      "FAQ & onboarding walkthrough",
    ],
    resultsNote:
      "Demonstrates a complete URL-to-assistant workflow where any storefront's public pages become a 24/7 grounded chat experience for sizing, stock, delivery, and return questions.",
    visualVariant: "websitesupportbot",
    hasPendingDetails: false,
    cardTheme: {
      bg: "#183582",
      fg: "#F2F2F0",
      muted: "rgba(242, 242, 240, 0.86)",
      tagBg: "rgba(255, 255, 255, 0.12)",
      tagBorder: "rgba(255, 255, 255, 0.22)",
      btnBg: "#F2F2F0",
      btnFg: "#0A0A0B",
      frameBg: "#0B0D14",
    },
    heroScreenshot: {
      label: "Product Hero",
      title: "Interactive Store Assistant Preview",
      src: "/work/websitesupportbot/hero-desktop.jpg",
      alt: "Ragify hero section with live connected store chat preview",
      urlLabel: "website-support-bot.vercel.app",
    },
    featureScreens: [
      {
        label: "Feature 01",
        title: "URL-to-Knowledge-Base Workflow",
        description:
          "Users paste any store URL to build an indexed knowledge base from public pages without manual FAQ entry.",
        src: "/work/websitesupportbot/workflow-desktop.jpg",
        alt: "Ragify how it works section showing URL ingestion step",
        urlLabel: "website-support-bot.vercel.app",
      },
      {
        label: "Feature 02",
        title: "Strictly Grounded 24/7 Answers",
        description:
          "The assistant answers specific sizing, stock, delivery, and return-window questions directly from indexed store content.",
        src: "/work/websitesupportbot/grounded-answers-desktop.jpg",
        alt: "Ragify grounded Q&A preview answering blue denim jeans availability and delivery",
        urlLabel: "website-support-bot.vercel.app",
      },
      {
        label: "Feature 03",
        title: "FAQ & Agent Creation CTA",
        description:
          "Clear answers on how public-page indexing works paired with direct Create Agent onboarding.",
        src: "/work/websitesupportbot/faq-cta-desktop.jpg",
        alt: "Ragify FAQ and bottom Create Agent CTA",
        urlLabel: "website-support-bot.vercel.app",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
