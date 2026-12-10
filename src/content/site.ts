export const siteConfig = {
  name: "Hoizon",
  tagline: "Bring us the problem. We build the fix.",
  description:
    "Hoizon builds custom websites, smart assistants, and business tools for growing companies.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  isPlaceholderDomain: !process.env.NEXT_PUBLIC_SITE_URL,
  email: "hoizonai@gmail.com",
  timezone: "Asia/Kolkata (IST, UTC+5:30)",
  socials: {
    linkedin: "https://www.linkedin.com/in/sanmuk/",
    github: "https://github.com/Shanmukh89",
    // instagram: "[PLACEHOLDER: INSTAGRAM URL]",
    // booking: "[PLACEHOLDER: CAL.COM BOOKING URL]",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
  capabilities: [
    "Practical AI Tools",
    "Custom Business Software",
    "Clear Product Design",
    "Time-Saving Automation",
  ],
  industries: [
    {
      index: "01",
      name: "Software & Tech",
      focus: "Web apps, customer portals, and smart product features.",
    },
    {
      index: "02",
      name: "Online Stores & Retail",
      focus: "Shopping assistants, order tracking, and stock updates.",
    },
    {
      index: "03",
      name: "Healthcare & Wellness",
      focus: "Patient booking tools and quick answer helpers.",
    },
    {
      index: "04",
      name: "Education & Training",
      focus: "Student portals and study support assistants.",
    },
    {
      index: "05",
      name: "Real Estate",
      focus: "Buyer inquiry bots and property listing sites.",
    },
    {
      index: "06",
      name: "Professional Services",
      focus: "Client portals, document search, and automatic reports.",
    },
    {
      index: "07",
      name: "Restaurants & Hospitality",
      focus: "QR table ordering, kitchen screens, and guest help.",
    },
  ],
  process: [
    {
      step: "01",
      title: "Listen",
      description: "We learn how your business works and where time is lost.",
    },
    {
      step: "02",
      title: "Plan",
      description: "We agree on a clear goal, timeline, and budget.",
    },
    {
      step: "03",
      title: "Design",
      description: "We sketch simple screens your team can test early.",
    },
    {
      step: "04",
      title: "Build",
      description: "We build your website, tool, or assistant step by step.",
    },
    {
      step: "05",
      title: "Launch",
      description: "We put it live and make sure your team feels ready.",
    },
    {
      step: "06",
      title: "Support",
      description: "We refine and improve it as your business grows.",
    },
  ],
} as const;
