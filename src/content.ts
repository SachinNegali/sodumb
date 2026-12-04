/**
 * Single source of truth for all site content.
 * Edit values here to update the whole portfolio — no need to touch components.
 */

export const site = {
  name: "Sachin N",
  domain: "doievenmakesense.com",
  location: "Bengaluru, India",
  // Shown as a live clock on the card.
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  title: "Full-stack engineer · 6 years · web & mobile",
  bio: `Been a Founding Engineer, A failed Founder and Mostly a fullstack developer at early startups an Academic failure and an Absolute Idiot.`,
  ownership: `Builds it, ships it, owns it end to end, especially when shit hits the fan.`,
  bio2: `Make Terrilble life choices but good design choices`,
  status: `Ran out of runway, not ideas. Hire me before I start another startup.`,
  // availability: "Open to senior full-stack / React Native, remote-first",
  availability: "",
  // Downloadable résumé (lives in /public).
  resume: "/SachinResume.pdf",
  description:
    "Full-stack engineer with 5+ years building and scaling production web and mobile applications.",
} as const;

export const skills: { label: string; value: string }[] = [
  { label: "Languages", value: "JavaScript, TypeScript, ReScript, SQL" },
  {
    label: "Frontend",
    value: "React, React Native, Next.js, Expo, Redux, React Query, Tailwind",
  },
  {
    label: "Backend & real-time",
    value: "Node, Express, WebSockets, RabbitMQ, Kafka, Redis, Payments",
  },
  {
    label: "Data & cloud",
    value: "MongoDB, PostgreSQL, MySQL, Firebase, AWS",
  },
  {
    label: "Systems & architecture",
    value:
      "Distributed systems, Microservices, Event-driven architecture, Message queues, Pub/sub, Caching, API design, System design",
  },
  { label: "Practice", value: "Jest, RNTL, CI/CD, Code review, Agile" },
];

export const contact = {
  email: "sachinsnegali@gmail.com",
  phone: "+91 93805 96673",
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sachin-negali-4162631a6",
    },
    { label: "GitHub", href: "https://github.com/SachinNegali" },
    // { label: "doievenmakesense.com ↗", href: "https://doievenmakesense.com/" },
  ],
} as const;

export const jobs: {
  // Company name(s) shown on the card, each linking out (links from the résumé).
  co: { name: string; href: string }[];
  role: string;
  dates: string;
  location?: string;
  points: string[];
  stack: string;
}[] = [
  {
    co: [
      { name: "Within", href: "https://app.withinapp.com/" },
      { name: "THaF", href: "https://www.tankhalfull.com/" },
    ],
    role: "Founder & Full-Stack",
    dates: "Dec 2025 – Present",
    points: [
      "Building THaF, a group-riding platform with ~200ms in-ride messaging, real-time group tracking and SOS alerts.",
      "Running Within, a web + mobile wellness app at 1K+ monthly users.",
      "10K+ downloads across Within and THaF combined.",
      "Own everything end to end: product, mobile, web, backend and AWS infrastructure.",
    ],
    stack: "React Native, Next.js, Node, MongoDB, Redis, RabbitMQ, AWS",
  },
  {
    co: [{ name: "Porter", href: "https://porter.in/" }],
    role: "SDE II (Contract)",
    dates: "May 2025 – Dec 2025",
    location: "Bengaluru",
    points: [
      "Owned a rewards-based utilization module in ReScript (React) end to end for 10K+ daily users, lifting order fulfilment by 8%.",
      "Architected a JSON-driven RBAC configuration platform so non-engineering teams manage product configs on their own.",
      "Drove features from design to release, defining API contracts with product and backend teams.",
    ],
    stack: "ReScript, React, TypeScript",
  },
  {
    co: [
      {
        name: "Unsweetened Beauty",
        href: "https://www.linkedin.com/company/unsweetened-beauty/",
      },
    ],
    role: "Founding SDE",
    dates: "Mar 2023 – Feb 2025",
    location: "Remote",
    points: [
      "First engineering hire. Built the React Native app from scratch: Google Play Hidden Gem 2023.",
      "Built and scaled two production web apps from the ground up on React, Node and MySQL.",
      "Integrated secure payment gateways across web and mobile.",
      "Set early engineering standards alongside the co-founders, design and product.",
    ],
    stack: "React Native, Redux, React, Node, MySQL, Redis, Kafka, Payments",
  },
  {
    co: [
      { name: "LogiPe Fintech", href: "https://www.linkedin.com/company/logipe/" },
    ],
    role: "SDE",
    dates: "Aug 2022 – Mar 2023",
    location: "Bengaluru",
    points: [
      "Built React web and React Native iOS/Android apps powering core fintech features for 20K+ customers.",
      "Used Redux across complex, multi-step transaction flows.",
      "Built key modules and integrated payment gateways, third-party SDKs and REST APIs.",
    ],
    stack: "React, React Native, Redux, REST, Payments",
  },
  {
    co: [
      { name: "LetsEndorse", href: "https://www.linkedin.com/company/letsendorse/" },
    ],
    role: "SDE",
    dates: "Apr 2021 – Aug 2022",
    location: "Bengaluru",
    points: [
      "Sole engineer on 2 production apps, from data model to UI.",
      "Prototyped and shipped microservices-based web and mobile apps in close partnership with UX designers.",
    ],
    stack: "React, React Native, Node, MongoDB",
  },
];

export const projects: {
  name: string;
  url: string;
  href: string;
  /** Path in /public to a screenshot; leave undefined to show the placeholder. */
  image?: string;
  desc: string;
  stack: string;
}[] = [
  {
    name: "THaF",
    url: "tankhalfull.com",
    href: "https://tankhalfull.com",
    desc: "Group riding app: navigation, real-time group tracking, invite-only rides, SOS alerts, chat, expenses and media sharing.",
    stack:
      "React · React Native · Node · MongoDB · Redis · RabbitMQ · WebSockets · SSE · AWS",
  },
  {
    name: "Within",
    url: "app.withinapp.com",
    href: "https://app.withinapp.com",
    desc: "Wellness app for web and mobile: guided meditation, journaling, focus challenges and study rooms.",
    stack: "Next.js · React Native · Redux · Node · MongoDB · AWS · Razorpay",
  },
];
