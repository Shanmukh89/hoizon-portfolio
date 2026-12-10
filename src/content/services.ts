export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  problem: string;
  summary: string;
  outcome: string;
  deliverables: string[];
}

export const services: ServiceItem[] = [
  {
    id: "ai-web-development",
    index: "01",
    title: "Smart Websites",
    shortTitle: "Smart Websites",
    problem: "Visitors leave when your site feels slow or unclear.",
    summary: "Clear, fast websites that turn visitors into paying customers.",
    outcome: "More qualified leads and a site your team is proud to share.",
    deliverables: [
      "Custom business website",
      "Focused landing pages",
      "Mobile-ready design",
    ],
  },
  {
    id: "ai-chatbots-assistants",
    index: "02",
    title: "Customer Support Chatbots",
    shortTitle: "Support Chatbots",
    problem: "Your team wastes hours answering the same customer questions.",
    summary: "Helpful chat assistants trained on your own business information.",
    outcome: "Customers get instant, accurate answers any time of day.",
    deliverables: [
      "Website support chatbot",
      "Trained on your documents",
      "24/7 customer replies",
    ],
  },
  {
    id: "ai-agents-automation",
    index: "03",
    title: "AI Task Helpers",
    shortTitle: "AI Task Helpers",
    problem: "Staff get stuck sorting emails, forms, and daily requests by hand.",
    summary: "Smart helpers that read, sort, and complete routine tasks for you.",
    outcome: "Your team spends less time on busywork and more time on clients.",
    deliverables: [
      "Automatic request sorting",
      "Document reading helpers",
      "Human review steps",
    ],
  },
  {
    id: "custom-software-saas",
    index: "04",
    title: "Custom Software & Apps",
    shortTitle: "Custom Software",
    problem: "Off-the-shelf tools force your business into messy workarounds.",
    summary: "Web apps, portals, and dashboards built around how you work.",
    outcome: "Software that fits your business instead of slowing it down.",
    deliverables: [
      "Custom web app",
      "Team admin dashboard",
      "Customer login portal",
    ],
  },
  {
    id: "workflow-systems-automation",
    index: "05",
    title: "Connected Business Tools",
    shortTitle: "Connected Tools",
    problem: "Copying data between spreadsheets and apps causes costly mistakes.",
    summary: "Connect the tools you already use so updates happen automatically.",
    outcome: "Clean records and automatic reports without manual copy-pasting.",
    deliverables: [
      "Lead tracking setup",
      "Automatic weekly reports",
      "Synced business tools",
    ],
  },
];

